import React from 'react'
import { useNavigate } from 'react-router-dom'
import styles from "../estilos/Sitio.module.css"
import CardLayout from '../componentes/CardLayout'
import atrasPng from '../assets/icons/atras_512.png'
import mapaSitioImg from '../assets/icons/sitio.png' 

export default function Sitio() {
  const navigate = useNavigate()

  return (
    <div className={styles.sitioContainer}>
      <h1 className={styles.sitioTitulo}>Mapa del Sitio - SmartParking</h1>

      <main className={styles.screen}>
        <CardLayout>
          {/* Botón superior */}
          <div className={styles.topButtons}>
            <img
              src={atrasPng}
              alt="Atrás"
              className={styles.iconoSolo}
              onClick={() => navigate("/Configuracion")}
            />
          </div>

          {/* Imagen del mapa del sitio */}
          <div className={styles.imagenMapa}>
            <img
              src={mapaSitioImg}
              alt="Mapa del sitio SmartParking"
              className={styles.mapaEstilo}
            />
          </div>
        </CardLayout>
      </main>
    </div>
  )
}

