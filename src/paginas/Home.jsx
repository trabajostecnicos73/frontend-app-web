// Importación de estilos CSS específicos para la pantalla Home
import styles from "../estilos/Home.module.css";

// Importación de componentes reutilizables
import MapaUbicacion from "../componentes/MapaUbicacion"; 
import ButtonPng from "../componentes/ButtonPng";         

// Importación de imágenes
import configPng from "../assets/icons/configuracion_512.png";
import pagoPng from "../assets/icons/pago_512.png";
import motoPng from "../assets/icons/moto.png";
import carrosPng from "../assets/icons/carros.png";

// Importación de hooks
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

// Importación de la URL base de la API
import { API_URL } from "../config/api";

// Importación de la ubicación del parqueadero (lat, lng, nombre, dirección)
import { UBICACION_PARQUEADERO } from "../config/ubicacion";

export default function Home() {
  const navigate = useNavigate();
  const [cupos, setCupos] = useState({ motos: 0, autos: 0 });

  // 🔹 Al montar el componente, pedimos los cupos al backend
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
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          // Construimos la URL de Google Maps con origen y destino
          const url = `https://www.google.com/maps/dir/?api=1&origin=${latitude},${longitude}&destination=${UBICACION_PARQUEADERO.lat},${UBICACION_PARQUEADERO.lng}&travelmode=driving`;
          window.open(url, "_blank"); // Abrir en nueva pestaña
        },
        (error) => {
          console.error("❌ Error obteniendo ubicación:", error);
          // Si falla la geolocalización, usamos el link directo del parqueadero
          window.open(UBICACION_PARQUEADERO.linkGoogleMaps, "_blank");
        }
      );
    } else {
      // Si el navegador no soporta geolocalización, usamos el link directo
      window.open(UBICACION_PARQUEADERO.linkGoogleMaps, "_blank");
    }
  };

  return (
    <div className={styles.screen}>
      {/*  Botones en la parte superior */}
      <div className={styles.topButtons}>
        <img 
          src={configPng} 
          alt="Config" 
          className={styles.iconoSolo} 
          onClick={() => navigate("/configuracion")} 
        />
      </div>

      {/* 🔹 Título de sección */}
      <h2 className={styles.sectionTitle}>CUPOS DISPONIBLES</h2>

      {/* 🔹 Sección de estadísticas de cupos */}
      <div className={styles.stats}>
        <ButtonPng 
          text={`Motos: ${cupos.motos}`} 
          icon={motoPng} 
          className={styles.statsButton} 
          onClick={() => navigate("/reservas")} 
        />

        <ButtonPng 
          text={`Vehículos Pequeños y Otros: ${cupos.autos}`} 
          icon={carrosPng} 
          className={styles.statsButton} 
          onClick={() => navigate("/reservas")} 
        />
      </div>

      {/*  Mapa de ubicación del parqueadero */}
      <div className={styles.mapaWrapper}>
        {/* Al hacer click en el mapa, se abre Google Maps con la ruta */}
        <div className={styles.mapa} onClick={abrirRutaEnMaps}>
          <MapaUbicacion />
        </div>
      </div>

      {/*  Sección de accesos rápidos */}
      <div className={styles.accesosVerticales}>
        
        <ButtonPng 
          text="Pago" 
          className={styles.botonAcceso}
          icon={pagoPng} 
          onClick={() => navigate("/costo")}
        />
      </div>
    </div>
  );
}


