import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CardLayout from '../componentes/CardLayout'
import InputField from '../componentes/InputField'
import Button from '../componentes/Button'
import TermsCheckbox from '../componentes/TermsCheckbox'
import styles from '../estilos/Registro.module.css'
import { API_URL } from '../config/api'

export default function Registro() {
  const navigate = useNavigate()

  // Estados locales para los campos
  const [nombre, setNombre] = useState('')
  const [apellido, setApellido] = useState('')
  const [cedula, setCedula] = useState('')
  const [telefono, setTelefono] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [aceptaTerminos, setAceptaTerminos] = useState(false)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Función para manejar el registro
  const handleRegister = async (e) => {
    e.preventDefault()
    setLoading(true); setError(''); setSuccess('')

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden")
      setLoading(false)
      return
    }

    if (!aceptaTerminos) {
      setError("Debes aceptar los términos y condiciones")
      setLoading(false)
      return
    }

    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre,
          apellido,
          cedula,
          telefono,
          email,
          password
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || "Error al registrar usuario")
        setLoading(false)
        return
      }

      setSuccess("Registro exitoso. Ahora puedes iniciar sesión.")
      setTimeout(() => navigate("/iniciar-sesion"), 1200)
    } catch {
      setError("Error de conexión con el servidor")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className={styles.screen}>
      <CardLayout>
        <div className={styles.iconWrap}>
          <img
            src="/icons/icon-192.png"
            alt="SmartParking Logo"
            className={styles.iconImg} 
          />
        </div>

        <h1 className={styles.title}>REGISTRO</h1>

        {error && <p className={styles.msgError}>{error}</p>}
        {success && <p className={styles.msgOk}>{success}</p>}

        <form className={styles.form} onSubmit={handleRegister}>
          <InputField type="text" placeholder="Nombre" value={nombre} onChange={e => setNombre(e.target.value)} />
          <InputField type="text" placeholder="Apellido" value={apellido} onChange={e => setApellido(e.target.value)} />
          <InputField type="text" placeholder="No. Cédula" value={cedula} onChange={e => setCedula(e.target.value)} />
          <InputField type="tel" placeholder="Teléfono" value={telefono} onChange={e => setTelefono(e.target.value)} />
          <InputField type="email" placeholder="Correo Electrónico" value={email} onChange={e => setEmail(e.target.value)} />
          <InputField type="password" placeholder="Contraseña" value={password} onChange={e => setPassword(e.target.value)} />
          <InputField type="password" placeholder="Confirmar Contraseña" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />

          <TermsCheckbox checked={aceptaTerminos} onChange={e => setAceptaTerminos(e.target.checked)} />

          <Button type="submit" text={loading ? "Registrando..." : "REGISTRARME"} variant="primary" disabled={loading} />
        </form>

        <p className={styles.footer}>
          Ya tengo una cuenta{' '}
          <button
            type="button"
            className={styles.linkInline}
            onClick={() => navigate('/iniciar-sesion')}
          >
            Iniciar Sesión
          </button>
        </p>

        <div className={styles.backArrow}>
          <button
            type="button"
            className={styles.arrowBtn}
            onClick={() => navigate('/')}
          >
            ← Volver a Bienvenida
          </button>
        </div>
      </CardLayout>
    </main>
  )
}
