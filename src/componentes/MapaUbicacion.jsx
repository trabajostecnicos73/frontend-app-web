import styles from "../estilos/MapaUbicacion.module.css";
import { UBICACION_PARQUEADERO } from "../config/ubicacion";

export default function MapaUbicacion() {
  const { nombre, lat, lng, linkGoogleMaps } = UBICACION_PARQUEADERO;

  const abrirRutaEnMaps = () => {
    const esMovil = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          const url = esMovil
            ? `https://maps.google.com/?saddr=${latitude},${longitude}&daddr=${lat},${lng}`
            : `https://www.google.com/maps/dir/?api=1&origin=${latitude},${longitude}&destination=${lat},${lng}&travelmode=driving`;

          window.open(url, "_blank");
        },
        () => {
          window.open(linkGoogleMaps, "_blank");
        }
      );
    } else {
      window.open(linkGoogleMaps, "_blank");
    }
  };

  return (
    <div className={styles.mapaWrapper}>
      {/* Mapa embebido */}
      <iframe
        title={`Ubicación ${nombre}`}
        src={`https://www.google.com/maps?q=${lat},${lng}&output=embed`}
        width="100%"
        height="250"
        style={{ border: 0, borderRadius: "12px" }}
        allowFullScreen
        loading="lazy"
      />

      {/* Overlay invisible que cubre todo el mapa */}
      <div className={styles.overlay} onClick={abrirRutaEnMaps}></div>
    </div>
  );
}
