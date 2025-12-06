import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../estilos/Usuario.module.css";

import CardLayout from "../componentes/CardLayout";
import Button from "../componentes/Button";

import perfilPng from "../assets/icons/usuario.png";
import reservaPng from "../assets/icons/historial.png";
import atrasPng from "../assets/icons/atras_512.png";

import { API_URL } from "../config/api";

export default function Usuario() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState(null);
  const [reservas, setReservas] = useState([]);

  const handleCerrarSesion = () => {
    localStorage.removeItem("token");
    navigate("/"); // redirige al login o pantalla inicial
  };

  // ✅ Traer datos del usuario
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
          console.log("Perfil recibido:", data); // 👀 depuración
          setUsuario(data.user); // backend devuelve { user: {...} }
        } else {
          console.error("Error en la respuesta:", resp.status);
        }
      } catch (error) {
        console.error("Error obteniendo usuario:", error);
      }
    };

    fetchUsuario();
  }, [navigate]);

  // ✅ Traer historial de reservas
  useEffect(() => {
    const fetchReservas = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const resp = await fetch(`${API_URL}/reservas`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (resp.ok) {
          const data = await resp.json();
          console.log("Reservas recibidas:", data); // 👀 depuración
          // Soporta tanto { reservas: [...] } como directamente [...]
          setReservas(data.reservas || data || []);
        } else {
          console.error("Error en la respuesta reservas:", resp.status);
        }
      } catch (error) {
        console.error("Error obteniendo reservas:", error);
      }
    };

    fetchReservas();
  }, []);

  return (
    <main className={styles.screen}>
      <CardLayout>
        {/* Botón superior */}
        <div className={styles.topButtons}>
          <img
            src={atrasPng}
            alt="Atrás"
            className={styles.iconoSolo}
            onClick={() => navigate("/configuracion")}
          />
        </div>

        {/* Avatar y título */}
        <div className={styles.avatar}>
          <img
            src={usuario?.avatar || perfilPng} // ✅ ya no concatenamos API_URL
            alt="Usuario"
          />
        </div>
        <h2 className={styles.sectionTitle}>Mi Perfil</h2>

        {/* Información personal */}
        <div className={styles.infoCard}>
          {usuario ? (
            <>
              <p>
                <strong>Nombre:</strong> {usuario.nombre}
              </p>
              <p>
                <strong>Apellido:</strong> {usuario.apellido}
              </p>
              <p>
                <strong>Email:</strong> {usuario.email}
              </p>
              <p>
                <strong>Teléfono:</strong> {usuario.telefono}
              </p>
              <Button
                text="Editar Perfil"
                variant="primary"
                onClick={() => navigate("/editar-perfil")}
              />
            </>
          ) : (
            <p>Cargando información...</p>
          )}
        </div>

        {/* Historial dinámico */}
        <div className={styles.historial}>
          <h3>Historial de Reservas</h3>
          {reservas.length > 0 ? (
            reservas.map((reserva) => (
              <div key={reserva.id} className={styles.historialItem}>
                <img src={reservaPng} alt="Reserva" />
                <span>
                  Reserva #{reserva.id} -{" "}
                  {new Date(reserva.createdAt).toLocaleDateString()} -
                  {reserva.Vehiculo
                    ? `${reserva.Vehiculo.placa} (${reserva.Vehiculo.tipo})`
                    : "Sin vehículo"}{" "}
                  - <strong>Estado:</strong> {reserva.estado || "Desconocido"}
                </span>
              </div>
            ))
          ) : (
            <p>No tienes reservas registradas.</p>
          )}
        </div>

        {/* Botón cerrar sesión */}
        <div className={styles.actions}>
          <button className={styles.buttonLogout} onClick={handleCerrarSesion}>
            Cerrar Sesión
          </button>
        </div>
      </CardLayout>
    </main>
  );
}
