import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

// Importación de componentes reutilizables
import CardLayout from '../componentes/CardLayout'
import HeaderIcon from '../componentes/HeaderIcon'
import InputField from '../componentes/InputField'
import Button from '../componentes/Button'

// Importación de estilos CSS específicos para esta pantalla
import styles from '../estilos/IniciarSesion.module.css'

// Importación de la URL base de la API
import { API_URL } from '../config/api'

// Componente principal de inicio de sesión
export default function IniciarSesion() {
  const navigate = useNavigate() // Hook para navegar entre rutas

  // Estados locales para manejar datos y feedback
  const [identifier, setIdentifier] = useState('') // Puede ser correo o cédula
  const [password, setPassword] = useState('') // Contraseña del usuario
  const [loading, setLoading] = useState(false) // Estado de carga al enviar formulario
  const [error, setError] = useState('') // Mensaje de error si falla el login
  const [success, setSuccess] = useState('') // Mensaje de éxito si el login es correcto

  // Función que maneja el proceso de login
  const handleLogin = async (e) => {
    e.preventDefault() // Evita que el formulario recargue la página
    setLoading(true); setError(''); setSuccess('') // Reinicia estados

    try {
      // Petición al backend para autenticar usuario
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }), // Se envían credenciales
      })

      const data = await response.json() // Se obtiene la respuesta en JSON
      
      // Si la respuesta no es exitosa, se muestra error
      if (!response.ok) {
        setError(data.error || "Error al iniciar sesión")
        setLoading(false)
        return
      }

      // Si el login es correcto, se guarda el token en localStorage
      localStorage.setItem("token", data.token)
      setSuccess("Inicio de sesión exitoso.")

      // Redirección según intención previa del usuario
      setTimeout(() => {
        const intencion = localStorage.getItem("intencionReserva")
        if (intencion === "true") {
          localStorage.removeItem("intencionReserva")
          navigate("/reservas") // Va a reservas si había intención
        } else {
          navigate("/Home") // Va al Home por defecto
        }
      }, 900)
    } catch {
      // Si ocurre un error de conexión con el servidor
      setError("Error de conexión con el servidor")
    } finally {
      // Se desactiva el estado de carga
      setLoading(false)
    }
  }

  // Renderizado del componente
  return (
    <main className={styles.screen}>
      <CardLayout>
        <HeaderIcon />
        <h1 className={styles.title}>INICIAR SESIÓN</h1>

        {/* Mensajes de error o éxito */}
        {error && <p className={styles.msgError}>{error}</p>}
        {success && <p className={styles.msgOk}>{success}</p>}

        {/* Formulario de login */}
        <form className={styles.form} onSubmit={handleLogin}>
          <InputField
            type="text"
            placeholder="Correo electrónico o cédula"
            value={identifier}
            onChange={e => setIdentifier(e.target.value)} // Actualiza estado
          />
          <InputField
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={e => setPassword(e.target.value)} // Actualiza estado
          />

          {/* Botón de login, deshabilitado si falta info o está cargando */}
          <Button
            type="submit"
            text={loading ? "Ingresando..." : "Ingresar"}
            variant="primary"
            disabled={loading || !identifier || !password}
          />
        </form>

        {/* Link para recuperar contraseña */}
        <p className={styles.footer}>
          <button
            type="button"
            className={styles.linkInline}
            onClick={() => navigate("/recuperar")}
          >
            ¿Olvidaste tu contraseña?
          </button>
        </p>

        {/* Link para registrarse */}
        <p className={styles.footer}>
          ¿No tienes cuenta?{" "}
          <button
            type="button"
            className={styles.linkInline}
            onClick={() => navigate("/registro")}
          >
            Registrarse
          </button>
        </p>

        {/* Botón para volver a la pantalla de bienvenida */}
        <div className={styles.backArrow}>
          <button
            type="button"
            className={styles.arrowBtn}
            onClick={() => navigate("/")}
          >
            ← Volver a Bienvenida
          </button>
        </div>
      </CardLayout>
    </main>
  )
}
