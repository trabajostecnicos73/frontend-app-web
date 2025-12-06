// Importamos hooks y utilidades
import { useState } from "react";
import { useNavigate } from "react-router-dom";

// Estilos
import styles from "../estilos/CambiarPassword.module.css";

// Componentes reutilizables
import CardLayout from "../componentes/CardLayout";
import Button from "../componentes/Button";

// Iconos
import atrasPng from "../assets/icons/atras_512.png";

// Configuración de la API
import { API_URL } from "../config/api";

export default function CambiarPassword() {
  const navigate = useNavigate();

  // 📌 Estado para manejar los campos del formulario
  const [form, setForm] = useState({
    actual: "",
    nueva: "",
    confirmar: "",
  });

  // 📌 Manejo de cambios en los inputs
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 📌 Enviar formulario al backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validación básica: nueva contraseña y confirmación deben coincidir
    if (form.nueva !== form.confirmar) {
      alert("❌ La nueva contraseña y la confirmación no coinciden");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("No hay sesión activa. Inicia sesión primero.");
        navigate("/");
        return;
      }

      // Petición al backend
      const resp = await fetch(`${API_URL}/profile/password`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          actual: form.actual,
          nueva: form.nueva,
        }),
      });

      const data = await resp.json();

      if (resp.ok) {
        alert("✅ Contraseña cambiada correctamente");
        navigate("/usuario"); // Redirige al perfil
      } else {
        alert("❌ Error al cambiar contraseña: " + (data.error || "desconocido"));
      }
    } catch (error) {
      console.error("Error:", error);
      alert("❌ Hubo un problema al cambiar la contraseña");
    }
  };

  return (
    <main className={styles.screen}>
      <CardLayout>
        {/* 🔝 Botón superior para volver */}
        <div className={styles.topButtons}>
          <img
            src={atrasPng}
            alt="Atrás"
            className={styles.iconoSolo}
            onClick={() => navigate("/usuario")}
          />
        </div>

        <h2 className={styles.sectionTitle}>Cambiar Contraseña</h2>

        {/* 📋 Formulario neumórfico */}
        <form className={styles.formNeo} onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label>Contraseña Actual</label>
            <input
              type="password"
              name="actual"
              value={form.actual}
              onChange={handleChange}
              className={styles.inputNeo}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label>Nueva Contraseña</label>
            <input
              type="password"
              name="nueva"
              value={form.nueva}
              onChange={handleChange}
              className={styles.inputNeo}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label>Confirmar Nueva Contraseña</label>
            <input
              type="password"
              name="confirmar"
              value={form.confirmar}
              onChange={handleChange}
              className={styles.inputNeo}
              required
            />
          </div>

          {/*  Botones de acción */}
          <div className={styles.actions}>
            <Button text="Guardar" variant="primary" type="submit" />
            <Button
              text="Cancelar"
              variant="secondary"
              onClick={() => navigate("/usuario")}
            />
          </div>
        </form>
      </CardLayout>
    </main>
  );
}

