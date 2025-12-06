// Importamos hooks de React y utilidades de navegación
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

// Importamos estilos CSS específicos para esta página
import styles from "../estilos/EditarPerfil.module.css";

// Componentes reutilizables
import CardLayout from "../componentes/CardLayout";
import Button from "../componentes/Button";

// Iconos
import perfilPng from "../assets/icons/usuario.png";
import atrasPng from "../assets/icons/atras_512.png";
import lapizPng from "../assets/icons/lapiz.png";

// Configuración de la API
import { API_URL } from "../config/api";

export default function EditarPerfil() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  // Estado del usuario con datos básicos y avatar
  const [usuario, setUsuario] = useState({
    nombre: "",
    apellido: "",
    email: "",
    telefono: "",
    avatar: null,
    avatarPreview: null,
  });

  // Traer datos actuales del usuario al cargar la página
  useEffect(() => {
    const fetchUsuario = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/");
          return;
        }

        const resp = await fetch(`${API_URL}/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (resp.ok) {
          const data = await resp.json();
          setUsuario((prev) => ({
            ...prev,
            nombre: data.user.nombre || "",
            apellido: data.user.apellido || "",
            email: data.user.email || "",
            telefono: data.user.telefono || "",
            avatarPreview: data.user.avatar || null,
          }));
        }
      } catch (error) {
        console.error("Error obteniendo usuario:", error);
      }
    };

    fetchUsuario();
  }, [navigate]);

  // Manejo de cambios en inputs de texto
  const handleChange = (e) => {
    setUsuario({ ...usuario, [e.target.name]: e.target.value });
  };

  // Manejo de cambios en avatar (imagen)
  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUsuario({
        ...usuario,
        avatar: file,
        avatarPreview: URL.createObjectURL(file),
      });
    }
  };

  // Guardar cambios con FormData (PUT /profile)
  const handleGuardar = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();

      formData.append("nombre", usuario.nombre);
      formData.append("apellido", usuario.apellido);
      formData.append("email", usuario.email);
      formData.append("telefono", usuario.telefono);

      if (usuario.avatar) {
        formData.append("avatar", usuario.avatar);
      }

      const resp = await fetch(`${API_URL}/profile`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (resp.ok) {
        const updated = await resp.json();
        
        setUsuario((prev) => ({
          ...prev,
          avatar: null,
          avatarPreview: updated.user.avatar 
            ? `${updated.user.avatar}?t=${Date.now()}`
            : prev.avatarPreview,
        }));
        
        navigate("/usuario");
      } else {
        const errorData = await resp.json();
        alert(errorData.error || "Error al actualizar perfil");
      }
    } catch (error) {
      console.error("Error guardando perfil:", error);
      alert("Error inesperado al guardar el perfil");
    }
  };

  return (
    <main className={styles.screen}>
      <CardLayout>
        {/* Botón superior para volver */}
        <div className={styles.topButtons}>
          <img
            src={atrasPng}
            alt="Atrás"
            className={styles.iconoSolo}
            onClick={() => navigate("/usuario")}
          />
        </div>

        {/* Avatar editable con lápiz */}
        <div
          className={styles.avatar}
          onClick={() => fileInputRef.current.click()}
        >
          <img
            src={usuario.avatarPreview || perfilPng}
            alt="Usuario"
            className={styles.avatarImg}
          />
          <img src={lapizPng} alt="Editar" className={styles.avatarEditIcon} />
        </div>

        {/* Input oculto para subir avatar */}
        <input
          type="file"
          ref={fileInputRef}
          style={{ display: "none" }}
          accept="image/png, image/jpeg"
          onChange={handleAvatarChange}
        />

        <h2 className={styles.sectionTitle}>Editar Perfil</h2>

        {/* Formulario neumórfico */}
        <form className={styles.formNeo} onSubmit={handleGuardar}>
          <div className={styles.formGroup}>
            <label>Nombre</label>
            <input
              type="text"
              name="nombre"
              value={usuario.nombre}
              onChange={handleChange}
              className={styles.inputNeo}
            />
          </div>

          <div className={styles.formGroup}>
            <label>Apellido</label>
            <input
              type="text"
              name="apellido"
              value={usuario.apellido}
              onChange={handleChange}
              className={styles.inputNeo}
            />
          </div>

          <div className={styles.formGroup}>
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={usuario.email}
              onChange={handleChange}
              className={styles.inputNeo}
            />
          </div>

          <div className={styles.formGroup}>
            <label>Teléfono</label>
            <input
              type="text"
              name="telefono"
              value={usuario.telefono}
              onChange={handleChange}
              className={styles.inputNeo}
            />
          </div>

          {/* Botones de acción */}
          <div className={styles.cambios}>
            <Button text="Guardar Cambios" variant="primary" type="submit" />
            <Button
              text="Cancelar"
              variant="secondary"
              onClick={() => navigate("/usuario")}
            />
            <Button
              text="Cambiar Contraseña"
              variant="secondary"
              onClick={() => navigate("/cambiar-password")}
            />
          </div>
        </form>
      </CardLayout>
    </main>
  );
}