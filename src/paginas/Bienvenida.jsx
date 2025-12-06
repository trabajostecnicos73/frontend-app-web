// Importamos React y useNavigate para manejar navegación
import React from 'react'
import { useNavigate } from 'react-router-dom'

// Importamos componentes reutilizables
import CardLayout from '../componentes/CardLayout'
import HeaderIcon from '../componentes/HeaderIcon'
import Button from '../componentes/Button'

// Importamos estilos específicos de esta pantalla
import styles from '../estilos/Bienvenida.module.css'

// Componente funcional Bienvenida
export default function Bienvenida() {
  const navigate = useNavigate()

  return (
    <main className={styles.screen}>
      <CardLayout>
        {/* Ícono superior con branding */}
        <HeaderIcon />

        {/* Título principal */}
        <h1 className={styles.title}>BIENVENIDO A</h1>
        <h2 className={styles.subtitle}>SMARTPARKING</h2>

        {/* Botones de acción */}
        <div className={styles.actions}>
          <Button
            text="Estacionar"
            variant="primary"
            onClick={() => navigate('/estacionar')}
          />
          <Button
            text="Iniciar Sesión"
            variant="primary"
            onClick={() => navigate('/iniciar-sesion')}
          />
          <Button
            text="Registrarse"
            variant="primary"
            onClick={() => navigate('/registro')}
          />
        </div>
      </CardLayout>
    </main>
  )
}
