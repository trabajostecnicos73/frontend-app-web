import styles from "../estilos/ConfirmaReserva.module.css";
import { QRCodeCanvas } from "qrcode.react"; // Librería para generar QR
import { useLocation, useNavigate } from "react-router-dom";
import { API_URL } from "../config/api";
import { useState, useEffect } from "react";
import jsPDF from "jspdf"; // Librería para generar PDF

// 📌 Iconos
import atrasPng from "../assets/icons/atras_512.png";
import notiPng from "../assets/icons/notificacion_512.png";

// 📌 Componentes reutilizables
import CardLayout from "../componentes/CardLayout";
import Button from "../componentes/Button";

export default function ConfirmaReserva() {
  const { state } = useLocation(); // recibe datos enviados desde Vehículos.jsx o Reservas.jsx
  const navigate = useNavigate();

  // 📌 Extraemos datos de la reserva y del vehículo
  const { reserva, placa, tipo, color } = state || {};

  // ✅ Generar código de reserva una sola vez al montar
  const [codigoReserva, setCodigoReserva] = useState("");

  useEffect(() => {
    if (reserva?.codigo) {
      setCodigoReserva(reserva.codigo);
    } else {
      setCodigoReserva(`RV-${placa}-${Date.now()}`);
    }
  }, [reserva, placa]);

  // Ubicación del parqueadero (si no está disponible, mostramos "No disponible")
  const ubicacion = reserva?.ubicacion || "No disponible";

  // Datos que se codifican en el QR
  const qrData = JSON.stringify({
    codigoReserva,
    placa: placa || reserva?.Vehiculo?.placa,
    tipo: tipo || reserva?.Vehiculo?.tipo,
    color: color || reserva?.Vehiculo?.color,
    ubicacion,
  });

  // 📌 Confirmar la reserva (PUT /reservas/:id/confirmar)
  const handleAceptar = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("No hay sesión activa. Inicia sesión primero.");
        return;
      }

      if (!reserva?.id) {
        alert("❌ No hay reserva provisional para confirmar");
        return;
      }

      const reservaResp = await fetch(`${API_URL}/reservas/${reserva.id}/confirmar`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await reservaResp.json();

      if (reservaResp.ok) {
        // ✅ Generar PDF estilizado
        const doc = new jsPDF();

        // --- Encabezado ---
        doc.setFontSize(18);
        doc.setTextColor(40, 40, 40);
        doc.text("SmartParking - Confirmación de Reserva", 20, 20);

        doc.setDrawColor(100);
        doc.line(20, 25, 190, 25);

        // --- Datos en tabla ---
        doc.setFontSize(12);
        doc.setTextColor(60, 60, 60);

        const datos = [
          ["Código", data.reserva.codigo],
          ["Placa", placa || reserva?.Vehiculo?.placa],
          ["Tipo", tipo || reserva?.Vehiculo?.tipo],
          ["Color", color || reserva?.Vehiculo?.color],
          ["Ubicación", data.reserva.ubicacion],
        ];

        let y = 40;
        datos.forEach(([label, valor]) => {
          doc.text(`${label}:`, 20, y);
          doc.text(String(valor), 80, y);
          y += 10;
        });

        // --- Hora de confirmación ---
        const horaConfirmacion = new Date().toLocaleString("es-CO");
        doc.text(`Hora de confirmación: ${horaConfirmacion}`, 20, y + 10);

        // --- Insertar QR ---
        const qrCanvas = document.querySelector("canvas");
        if (qrCanvas) {
          const qrDataUrl = qrCanvas.toDataURL("image/png");
          doc.addImage(qrDataUrl, "PNG", 140, 40, 50, 50);
        }

        // --- Pie de página ---
        doc.setFontSize(10);
        doc.setTextColor(120);
        doc.text("Sistema de Reservas SmartParking © 2025", 20, 280);

        // Guardar PDF
        doc.save(`reserva_${data.reserva.codigo}.pdf`);

        alert(`✅ Reserva confirmada. Código: ${data.reserva.codigo}, Ubicación: ${data.reserva.ubicacion}`);
        navigate("/Home");
      } else {
        alert("❌ Hubo un problema al confirmar la reserva: " + (data.error || "desconocido"));
      }
    } catch (error) {
      console.error("Error:", error);
      alert("❌ Hubo un problema al confirmar la reserva");
    }
  };

  // 📌 Cancelar la reserva (PUT /reservas/:id/cancelar)
  const handleCancelar = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token || !reserva?.id) {
        navigate("/Home");
        return;
      }

      await fetch(`${API_URL}/reservas/${reserva.id}/cancelar`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      navigate("/reservas");
    } catch (error) {
      console.error("Error al cancelar:", error);
      navigate("/reservas");
    }
  };

  return (
    <main className={styles.screen}>
      <CardLayout>
        {/* Botones superiores */}
        <div className={styles.topButtons}>
          <img
            src={atrasPng}
            alt="Atrás"
            className={styles.iconoSolo}
            onClick={handleCancelar}
          />
        </div>

        {/* Sección principal */}
        <section className={styles.formulario}>
          <h2 className={styles.sectionTitle}>CONFIRMACIÓN DE RESERVA</h2>

          {/* QR con los datos de la reserva */}
          <div className={styles.qrContainer}>
            <QRCodeCanvas
              value={qrData}
              size={180}
              bgColor="#ffffff"
              fgColor="#000000"
              level="H"
              includeMargin
            />
          </div>

          {/* Detalles de la reserva */}
          <div className={styles.detallesReserva}>
            <div className={styles.linea}>
              <span className={styles.label}>Código de Reserva:</span>
              <span className={styles.valor}>{codigoReserva}</span>
            </div>
            <div className={styles.linea}>
              <span className={styles.label}>Placa:</span>
              <span className={styles.valor}>{placa || reserva?.Vehiculo?.placa}</span>
            </div>
            <div className={styles.linea}>
              <span className={styles.label}>Tipo:</span>
              <span className={styles.valor}>{tipo || reserva?.Vehiculo?.tipo}</span>
            </div>
            <div className={styles.linea}>
              <span className={styles.label}>Color:</span>
              <span className={styles.valor}>{color || reserva?.Vehiculo?.color}</span>
            </div>
            <div className={styles.linea}>
              <span className={styles.label}>Ubicación:</span>
              <span className={styles.valor}>{ubicacion}</span>
            </div>
          </div>

          {/* Botón de aceptar */}
          <div className={styles.actions}>
            <Button text="ACEPTAR" variant="primary" onClick={handleAceptar} />
          </div>
        </section>

        {/* Accesos rápidos */}
        <div className={styles.accesosVerticales}>
          <img
            src={notiPng}
            alt="Notificación"
            className={styles.iconoNotificacion}
            onClick={() => console.log("Notificación")}
          />
        </div>
      </CardLayout>
    </main>
  );
}
