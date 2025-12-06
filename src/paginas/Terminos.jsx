// src/paginas/Terminos.jsx
import React from 'react'
import { useNavigate } from 'react-router-dom'

// Componentes reutilizables
import CardLayout from '../componentes/CardLayout'
import Button from '../componentes/Button'

// Estilos
import styles from '../estilos/Terminos.module.css'

export default function Terminos() {
  const navigate = useNavigate()

  return (
    <main className={styles.screen}>
      <CardLayout>
        {/* Imagen superior en lugar de HeaderIcon */}
        <div className={styles.iconWrap}>
          <img
            src="/icons/icon-192.png"   // Ajusta la ruta según tu carpeta public/assets
            alt="SmartParking Logo"
            className={styles.iconImg}
          />
        </div>

        {/* Título */}
        <h1 className={styles.title}>Términos y Condiciones</h1>

        {/* Contenido legal */}
        <div className={styles.texto}>
          <p>
            Al registrarte y utilizar SmartParking, aceptas los siguientes términos:
          </p>
          <ul>
            <li>Tu información será tratada conforme a nuestra política de privacidad.</li>
            <li>El uso de los espacios de parqueo está sujeto a disponibilidad y reglas locales.</li>
            <li>SmartParking no se responsabiliza por objetos dejados en el vehículo.</li>
            <li>Los pagos realizados son finales y no reembolsables, salvo excepciones legales.</li>
            <li>El incumplimiento de normas puede conllevar suspensión de la cuenta.</li>
          </ul>
          <p>
            Para más detalles, puedes contactarnos o revisar nuestras políticas completas en la sección de ayuda.
          </p>
        </div>

        {/* Botón para volver atrás */}
        <Button
          text="Volver"
          onClick={() => navigate(-1)}
          variant="primary"
        />
      </CardLayout>
    </main>
  )
}
