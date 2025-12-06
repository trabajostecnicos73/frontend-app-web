import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../estilos/Vehiculos.module.css";

import configPng from "../assets/icons/configuracion_512.png";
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

  const handleReservar = async (vehiculo) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("⚠️ No hay sesión activa. Inicia sesión primero.");
        return;
      }

      // 1️⃣ Crear reserva provisional para este vehículo
      const reservaResp = await fetch(`${API_URL}/reservas`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ vehiculo_id: vehiculo.id }),
      });

      const data = await reservaResp.json();
      console.log("Respuesta creación reserva desde Vehículos:", data);

      if (!reservaResp.ok) {
        alert("❌ Error creando la reserva: " + (data.error || "desconocido"));
        return;
      }

      const reserva = data.reserva;

      // 2️⃣ Navegar a confirma-reserva con la reserva completa
      navigate("/confirma-reserva", {
        state: {
          reserva,
          placa: vehiculo.placa,
          tipo: vehiculo.tipo,
          color: vehiculo.color,
        },
      });
    } catch (error) {
      console.error("❌ Error creando reserva desde Vehículos:", error);
      alert("❌ Hubo un problema al crear la reserva");
    }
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
                onClick={() => handleReservar(v)}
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
            onClick={() => window.history.back()}
          />
          <img
            src={configPng}
            alt="Config"
            className={styles.iconoSolo}
            onClick={() => console.log("Config")}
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
