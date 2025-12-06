import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import styles from "../estilos/Costo.module.css";

import atrasPng from "../assets/icons/atras_512.png";
import configuracionPng from "../assets/icons/configuracion_512.png";

import CardLayout from "../componentes/CardLayout";
import Button from "../componentes/Button";
import SelectField from "../componentes/SelectField";

const Costo = () => {
  const navigate = useNavigate();

  const [reservasConfirmadas, setReservasConfirmadas] = useState([]);
  const [placaSeleccionada, setPlacaSeleccionada] = useState("");
  const [reserva, setReserva] = useState(null);
  const [costoTotal, setCostoTotal] = useState(0);

  // Cargar todas las reservas confirmadas
  useEffect(() => {
    const fetchReservas = async () => {
      try {
        const response = await fetch("http://localhost:4000/api/reservas/reservas-confirmadas");
        if (!response.ok) throw new Error("Error al obtener reservas");
        const data = await response.json();
        setReservasConfirmadas(data);
      } catch (error) {
        console.error("Error cargando reservas:", error);
      }
    };

    fetchReservas();
  }, []);

  // Generar cuenta desde backend
  const generarCuenta = async () => {
    try {
      const response = await fetch("http://localhost:4000/api/reservas/generar-cuenta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ placa: placaSeleccionada }),
      });

      if (!response.ok) throw new Error("Error al generar cuenta");
      const data = await response.json();

      setReserva(data);
      setCostoTotal(data.costoTotal);
    } catch (error) {
      console.error("Error generando cuenta:", error);
    }
  };

  // 👉 Nueva función para limpiar selección y recibo
  const handleLimpiar = () => {
    setReserva(null);
    setCostoTotal(0);
    setPlacaSeleccionada("");
  };

  return (
    <main className={styles.screen}>
      <CardLayout>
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

        <section className={styles.formulario}>
          <h2 className={styles.sectionTitle}>Recibo de Parqueo</h2>

          {/* Menú de selección de placa */}
          <SelectField
            value={placaSeleccionada}
            onChange={(e) => setPlacaSeleccionada(e.target.value)}
            options={reservasConfirmadas.map((r) => r.placa)}
            placeholder="Seleccione una placa"
            required
          />

          {placaSeleccionada && !reserva && (
            <div className={styles.actions}>
              <Button text="GENERAR CUENTA" variant="secondary" onClick={generarCuenta} />
              <Button text="LIMPIAR" variant="secondary" onClick={handleLimpiar} />
            </div>
          )}

          {reserva && (
            <div className={styles.recibo}>
              <p><strong>Placa:</strong> {reserva.placa}</p>
              <p><strong>Tipo de vehículo:</strong> {reserva.tipoVehiculo}</p>
              <p><strong>Ubicación:</strong> {reserva.ubicacion}</p>
              <p><strong>Fecha entrada:</strong> {reserva.fechaEntrada}</p>
              <p><strong>Hora entrada:</strong> {reserva.horaEntrada}</p>
              <p><strong>Fecha salida:</strong> {reserva.fechaSalida}</p>
              <p><strong>Hora salida:</strong> {reserva.horaSalida}</p>
              <p><strong>Minutos totales:</strong> {reserva.minutosTotales}</p>
              <p><strong>Costo total:</strong> {costoTotal > 0 ? `$${costoTotal}` : "Pendiente"}</p>

              <div className={styles.actions}>
                <Button text="PAGAR" variant="primary" onClick={() => navigate("/pagos", { state: { reserva } })}disabled={costoTotal === 0}/>
                <Button text="LIMPIAR" variant="secondary" onClick={handleLimpiar} />
              </div>
            </div>
          )}
        </section>
      </CardLayout>
    </main>
  );
};

export default Costo;

