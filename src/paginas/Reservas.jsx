import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import CardLayout from "../componentes/CardLayout";
import InputField from "../componentes/InputField";
import SelectField from "../componentes/SelectField";
import Button from "../componentes/Button";

import styles from "../estilos/Reservas.module.css";

import notiPng from "../assets/icons/notificacion_512.png";
import atrasPng from "../assets/icons/atras_512.png";
import configPng from "../assets/icons/configuracion_512.png";

import { API_URL } from "../config/api";
import { TIPOS_LISTA } from "../config/tiposVehiculo";   // ✅ catálogo compartido
import { normalizarTipo } from "../config/normalizarTipo"; // ✅ normalización

export default function Reservas() {
  const navigate = useNavigate();
  const [placa, setPlaca] = useState("");
  const [tipo, setTipo] = useState("");
  const [color, setColor] = useState("");

  // 👉 Función para reservar
  const handleReservar = async () => {
    if (!placa || !tipo || !color) {
      alert("⚠️ Por favor completa todos los campos");
      return;
    }

    const tipoNormalizado = normalizarTipo(tipo);

    // Validación según tipo de vehículo
    if (tipoNormalizado === "Vehiculo pequeño" || tipoNormalizado === "Otros vehículos") {
      const regexAuto = /^[A-Z]{3}[0-9]{3}$/;
      if (!regexAuto.test(placa)) {
        alert("⚠️ La placa de automóvil debe tener formato ABC123");
        return;
      }
    } else if (tipoNormalizado === "Motocicleta") {
      const regexMoto = /^[A-Z0-9]{5,6}$/;
      if (!regexMoto.test(placa)) {
        alert("⚠️ La placa de motocicleta debe tener entre 5 y 6 caracteres alfanuméricos");
        return;
      }
    }

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("⚠️ No hay sesión activa. Inicia sesión primero.");
        return;
      }

      let vehiculo_id;

      // 1️⃣ Buscar vehículo por placa
      const getResp = await fetch(`${API_URL}/vehiculos?placa=${placa}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (getResp.ok) {
        const v = await getResp.json();
        vehiculo_id = v.id;
      } else {
        // 2️⃣ Crear vehículo si no existe
        const vehiculoResp = await fetch(`${API_URL}/vehiculos`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ placa, tipo: tipoNormalizado, color }),
        });

        const vehiculoData = await vehiculoResp.json();
        if (!vehiculoResp.ok) {
          alert("❌ Error creando vehículo: " + (vehiculoData.error || "desconocido"));
          return;
        }

        vehiculo_id = vehiculoData?.vehiculo?.id || vehiculoData?.id;
      }

      if (!vehiculo_id) {
        alert("❌ No se pudo obtener el ID del vehículo");
        return;
      }

      // 3️⃣ Crear reserva provisional
      const reservaResp = await fetch(`${API_URL}/reservas`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ vehiculo_id }),
      });

      const data = await reservaResp.json();
      if (!reservaResp.ok) {
        alert("❌ Error creando la reserva: " + (data.error || "desconocido"));
        return;
      }

      const reserva = data.reserva;

      // 4️⃣ Navegar a confirma-reserva
      navigate("/confirma-reserva", {
        state: { reserva, placa, tipo: tipoNormalizado, color },
      });
    } catch (error) {
      console.error("Error en reservar:", error);
      alert("❌ Hubo un problema al crear la reserva");
    }
  };

  // 👉 Función para agregar vehículo sin reserva
  const handleAgregar = async () => {
    if (!placa || !tipo || !color) {
      alert("⚠️ Por favor completa todos los campos");
      return;
    }

    const tipoNormalizado = normalizarTipo(tipo);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("⚠️ No hay sesión activa. Inicia sesión primero.");
        return;
      }

      const vehiculoResp = await fetch(`${API_URL}/vehiculos`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ placa, tipo: tipoNormalizado, color }),
      });

      const vehiculoData = await vehiculoResp.json();
      if (!vehiculoResp.ok) {
        alert("❌ Error creando vehículo: " + (vehiculoData.error || "desconocido"));
        return;
      }

      alert("✅ Vehículo agregado correctamente");
      // Opcional: limpiar formulario
      setPlaca("");
      setTipo("");
      setColor("");
      // Opcional: navegar a lista de vehículos
      // navigate("/vehiculos");
    } catch (error) {
      console.error("❌ Error agregando vehículo:", error);
      alert("❌ Hubo un problema al agregar el vehículo");
    }
  };

  return (
    <main className={styles.screen}>
      <CardLayout>
        {/* Botones en la parte superior */}
        <div className={styles.topButtons}>
          <img
            src={atrasPng}
            alt="Atrás"
            className={styles.iconoSolo}
            onClick={() => navigate("/Home")}
          />
          <img
            src={configPng}
            alt="Config"
            className={styles.iconoSolo}
            onClick={() => navigate("/configuracion")}
          />
        </div>

        {/* Botón de vehículos registrados */}
        <div className={styles.vehiculosBtn}>
          <Button
            text="VEHÍCULOS REGISTRADOS"
            variant="secondary"
            onClick={() => navigate("/vehiculos")}
          />
        </div>

        {/* Formulario de nuevo vehículo */}
        <section className={styles.formulario}>
          <h2 className={styles.sectionTitle}>NUEVO VEHÍCULO</h2>

          <SelectField
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            options={TIPOS_LISTA}
            placeholder="Seleccione tipo"
          />

          <InputField
            type="text"
            placeholder="Placa"
            value={placa}
            onChange={(e) => setPlaca(e.target.value.toUpperCase())}
            maxLength={6}
          />

          <InputField
            type="text"
            placeholder="Color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />

          <div className={styles.actions}>
            <Button
              text="RESERVAR"
              variant="primary"
              onClick={handleReservar}
            />
            <Button
              text="AGREGAR"
              variant="secondary"
              onClick={handleAgregar}
            />
          </div>
        </section>

        {/* Sección de accesos rápidos */}
        <div className={styles.accesosVerticales}>
          <img
            src={notiPng}
            alt="notificación"
            className={styles.iconoNotificacion}
            onClick={() => window.history.back()}
          />
        </div>
      </CardLayout>
    </main>
  );
}
