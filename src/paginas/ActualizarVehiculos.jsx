import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../estilos/ActualizarVehiculos.module.css";

import atrasPng from "../assets/icons/atras_512.png";
import notiPng from "../assets/icons/notificacion_512.png";
import motoPng from "../assets/icons/moto.png";
import automovilPng from "../assets/icons/automovil.png";
import camionPng from "../assets/icons/camion.png";

import CardLayout from "../componentes/CardLayout";
import Button from "../componentes/Button";
import { API_URL } from "../config/api";

export default function Vehiculos() {
  const [vehiculos, setVehiculos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchVehiculos = async () => {
      try {
        const token = localStorage.getItem("token");
        const resp = await fetch(`${API_URL}/vehiculos`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await resp.json();

        // Manejo flexible según respuesta del backend
        setVehiculos(Array.isArray(data) ? data : data.vehiculos || []);
        console.log("Vehículos cargados:", data);
      } catch (error) {
        console.error("❌ Error cargando vehículos:", error);
      }
    };
    fetchVehiculos();
  }, []);

  // 👉 Nueva función: navegar a detalle del vehículo
  const handleDetalleVehiculo = (vehiculo) => {
    navigate("/detalle-vehiculo", { state: { vehiculo } });
  };

  const renderGrupo = (tipo, icono, titulo) => {
    const grupo = vehiculos.filter((v) => v.tipo === tipo);
    return (
      <div className={styles.vehiculoItem}>
        <img src={icono} alt={titulo} className={styles.iconoVehiculo} />
        <span className={styles.placaTexto}>{titulo}</span>
        <div className={styles.placasGrupo}>
          {grupo.length > 0 ? (
            grupo.map((v) => (
              <Button
                key={v.id}
                text={v.placa}
                variant="primary"
                onClick={() => handleDetalleVehiculo(v)}
              />
            ))
          ) : (
            <span>No hay vehículos registrados</span>
          )}
        </div>
      </div>
    );
  };

  return (
    <main className={styles.screen}>
      <CardLayout>
        {/* Botones en la parte superior */}
        <div className={styles.topButtons}>
          <img
            src={atrasPng}
            alt="Atrás"
            className={styles.iconoSolo}
            onClick={() => navigate("/Configuracion")}
          />
        </div>

        {/* Sección principal */}
        <section className={styles.formulario}>
          <h2 className={styles.sectionTitle}>VEHÍCULOS REGISTRADOS</h2>

          <div className={styles.vehiculosRegistrados}>
            {renderGrupo("Motocicleta", motoPng, "Motocicletas")}
            {renderGrupo("Vehiculo pequeño", automovilPng, "Vehículos Pequeños")}
            {renderGrupo("Otros vehiculos", camionPng, "Otros vehiculos")}
          </div>
        </section>

        {/* Sección de accesos rápidos */}
        <div className={styles.accesosVerticales}>
          <img
            src={notiPng}
            alt="Notificación"
            className={styles.iconoNotificacion}
            onClick={() => console.log("Notificación")}
          />
        </div>
      </CardLayout>
    </main>
  );
}
