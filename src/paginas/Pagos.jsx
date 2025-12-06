import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import styles from "../estilos/Pagos.module.css";

import atrasPng from "../assets/icons/atras_512.png";
import configuracionPng from "../assets/icons/configuracion_512.png";

import CardLayout from "../componentes/CardLayout";
import Button from "../componentes/Button";
import SelectField from "../componentes/SelectField";

const Pagos = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const reserva = state?.reserva;

  const [plataforma, setPlataforma] = useState("");

  const plataformasDisponibles = [
    { nombre: "Banco de Bogotá", url: "https://www.bancodebogota.com", app: "bancodebogota://" },
    { nombre: "Bancolombia", url: "https://www.bancolombia.com", app: "bancolombia://" },
    { nombre: "Davivienda", url: "https://www.davivienda.com", app: "davivienda://" },
    { nombre: "Nequi", url: "https://www.nequi.com.co", app: "nequi://" },
    { nombre: "PayPal", url: "https://www.paypal.com", app: "paypal://" },
    { nombre: "PSE", url: "https://www.pse.com.co", app: null },
  ];

  const handleIrAPago = () => {
    const destino = plataformasDisponibles.find(p => p.nombre === plataforma);

    if (!destino) {
      alert("❌ Seleccione una plataforma de pago válida.");
      return;
    }

    if (destino.app) {
      window.location.href = destino.app;
      setTimeout(() => {
        window.open(destino.url, "_blank");
      }, 2000);
    } else {
      window.open(destino.url, "_blank");
    }
  };

  if (!reserva) {
    return (
      <main className={styles.screen}>
        <CardLayout>
          <h2>No hay datos de reserva para pagar</h2>
          <Button text="Volver" variant="secondary" onClick={() => navigate("/Costo")} />
        </CardLayout>
      </main>
    );
  }

  return (
    <main className={styles.screen}>
      <CardLayout>
        {/* 🔝 Botones superiores */}
        <div className={styles.topButtons}>
          <img
            src={atrasPng}
            alt="Atrás"
            className={styles.iconoSolo}
            onClick={() => navigate("/Home")}
          />
          <img
            src={configuracionPng}
            alt="Configuración"
            className={styles.iconoSolo}
            onClick={() => navigate("/configuracion")}
          />
        </div>

        <h2 className={styles.sectionTitle}>Gestión de Pago</h2>

        <div className={styles.resumen}>
          <p><strong>Placa:</strong> {reserva.placa}</p>
          <p><strong>Tipo de vehículo:</strong> {reserva.tipoVehiculo}</p>
          <p><strong>Ubicación:</strong> {reserva.ubicacion}</p>
          <p><strong>Fecha entrada:</strong> {reserva.fechaEntrada}</p>
          <p><strong>Fecha salida:</strong> {reserva.fechaSalida}</p>
          <p><strong>Minutos totales:</strong> {reserva.minutosTotales}</p>
          <p><strong>Costo total:</strong> ${reserva.costoTotal}</p>
        </div>

        <SelectField
          value={plataforma}
          onChange={(e) => setPlataforma(e.target.value)}
          options={plataformasDisponibles.map(p => p.nombre)}
          placeholder="Seleccione banco o plataforma"
          required
        />

        <div className={styles.actions}>
          <Button text="IR A PAGAR" variant="primary" onClick={handleIrAPago} disabled={!plataforma} />
          <Button text="CANCELAR" variant="secondary" onClick={() => navigate("/Costo")} />
        </div>
      </CardLayout>
    </main>
  );
};

export default Pagos;
