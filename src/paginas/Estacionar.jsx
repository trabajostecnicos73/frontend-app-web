import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Importación de estilos CSS específicos para la pantalla Estacionar
import styles from "../estilos/Estacionar.module.css";

// Importación de componentes reutilizables
import MapaUbicacion from "../componentes/MapaUbicacion"; 
import ButtonPng from "../componentes/ButtonPng"; 

// Importación de imágenes
import motoPng from "../assets/icons/moto.png";
import carrosPng from "../assets/icons/carros.png";

// Importación de la URL base de la API
import { API_URL } from "../config/api";

// Importación de la ubicación del parqueadero (lat, lng, nombre, dirección)
import { UBICACION_PARQUEADERO } from "../config/ubicacion";

export default function Estacionar() {
  const navigate = useNavigate(); 
  const [cupos, setCupos] = useState({ motos: 0, autos: 0 });

  //  Al cargar el componente, pedimos los cupos al backend
  useEffect(() => {
    const fetchCupos = async () => {
      try {
        const resp = await fetch(`${API_URL}/cupos`);
        const data = await resp.json();
        setCupos({
          motos: data.motosDisponibles,
          autos: data.autosDisponibles,
        });
      } catch (error) {
        console.error("❌ Error obteniendo cupos:", error);
      }
    };
    fetchCupos();
  }, []);

  //  Función para abrir Google Maps con ruta desde la ubicación del usuario
  const abrirRutaEnMaps = () => {
    const esMovil = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;

          // URL de Google Maps con origen y destino
          const url = esMovil
            ? `https://maps.google.com/?saddr=${latitude},${longitude}&daddr=${UBICACION_PARQUEADERO.lat},${UBICACION_PARQUEADERO.lng}`
            : `https://www.google.com/maps/dir/?api=1&origin=${latitude},${longitude}&destination=${UBICACION_PARQUEADERO.lat},${UBICACION_PARQUEADERO.lng}&travelmode=driving`;

          window.open(url, "_blank");
        },
        (error) => {
          console.error("❌ Error obteniendo ubicación:", error);
          // Fallback: abrir link directo del parqueadero
          window.open(UBICACION_PARQUEADERO.linkGoogleMaps, "_blank");
        }
      );
    } else {
      // Fallback si el navegador no soporta geolocalización
      window.open(UBICACION_PARQUEADERO.linkGoogleMaps, "_blank");
    }
  };

  return (
    <div className={styles.screen}>
      {/* 🔹 Botón para volver a la pantalla de bienvenida */}
      <div className={styles.backArrow}>
        <button
          type="button"
          className={styles.arrowBtn}
          onClick={() => navigate("/")}
        >
          ← Volver a Bienvenida
        </button>
      </div>

      {/* 🔹 Mapa de ubicación del parqueadero */}
      <div className={styles.mapaWrapper}>
        {/* Al hacer click en el mapa, se abre Google Maps con la ruta */}
        <div className={styles.mapa} onClick={abrirRutaEnMaps}>
          <MapaUbicacion />
        </div>
      </div>

      {/* 🔹 Título de sección */}
      <h2 className={styles.sectionTitle}>CUPOS DISPONIBLES PARA RESERVAR</h2>

      {/* 🔹 Sección de estadísticas de cupos */}
      <div className={styles.stats}>
        <ButtonPng
          text={`Motos: ${cupos.motos}`}
          icon={motoPng}
          className={styles.statsButton}
          onClick={() => {
            localStorage.setItem("intencionReserva", "true");
            navigate("/iniciar-sesion");
          }}
        />

        <ButtonPng
          text={`Vehículos Pequeños y Otros: ${cupos.autos}`}
          icon={carrosPng}
          className={styles.statsButton}
          onClick={() => {
            localStorage.setItem("intencionReserva", "true");
            navigate("/iniciar-sesion");
          }}
        />
      </div>
    </div>
  );
}
