import { useNavigate } from "react-router-dom";
import styles from "../estilos/Configuracion.module.css";

import atrasPng from "../assets/icons/atras_512.png";
import historialPng from "../assets/icons/historial.png";
import pqrsPng from "../assets/icons/pqrs.png";
import usuarioPng from "../assets/icons/usuario.png";
import vehiculos_registradosPng from "../assets/icons/vehiculos_registrados.png";
import chatPng from "../assets/icons/chat.png";

import CardLayout from "../componentes/CardLayout";
import ButtonPng from "../componentes/ButtonPng";
import Button from "../componentes/Button"; // ✅ importado correctamente

export default function Configuracion() {
  const navigate = useNavigate();

  // ✅ función para cerrar sesión
  const handleCerrarSesion = () => {
    localStorage.removeItem("token"); // elimina la sesión
    navigate("/"); // redirige al login o pantalla inicial
  };

  return (
    <main className={styles.screen}>
      <CardLayout>
        {/* Botón superior */}
        <div className={styles.topButtons}>
          <img
            src={atrasPng}
            alt="Atrás"
            className={styles.iconoSolo}
            onClick={() => navigate("/Home")}
          />
        </div>

        {/* Sección principal */}
        <div className={styles.stats}>
          <ButtonPng
            text="Usuario"
            icon={usuarioPng}
            className={styles.statsButton}
            onClick={() => navigate("/Usuario")}
          />

          <ButtonPng
            text="Vehículos Registrados"
            icon={vehiculos_registradosPng}
            className={styles.statsButton}
            onClick={() => navigate("/Actualizar-Vehiculos")}
          />

          <ButtonPng
            text="PQRs"
            icon={pqrsPng}
            className={styles.statsButton}
            onClick={() => navigate("/pqrs")}
          />

          <ButtonPng
            text="Mapa del Sitio"
            icon={historialPng}
            className={styles.statsButton}
            onClick={() => navigate("/sitio")}
          />

          <ButtonPng
            text="Contacto"
            icon={chatPng}
            className={styles.statsButton}
            onClick={
              () => window.open("https://wa.me/573124345302", "_blank") // 👈 cambia el número por el tuyo
            }
          />
        </div>

        {/* cerrar sesión */}
        <section className={styles.cerrarsesion}>
          <div className={styles.actions}>
            <button
              className={styles.buttonLogout} // 🔹 usa la clase nueva
              onClick={handleCerrarSesion}
            >
              CERRAR SESIÓN
            </button>
          </div>
        </section>
      </CardLayout>
    </main>
  );
}
