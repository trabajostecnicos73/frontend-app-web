import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import styles from "../estilos/DetalleVehiculo.module.css";
import Button from "../componentes/Button";
import { API_URL } from "../config/api";

// Lista de tipos de vehículo disponibles
const TIPOS_LISTA = [
  { value: "Motocicleta", label: "Motocicleta" },
  { value: "Vehiculo pequeño", label: "Vehículo pequeño" },
  { value: "Otros vehiculos", label: "Otros vehículos" },
];

export default function DetalleVehiculo() {
  const location = useLocation();
  const navigate = useNavigate();
  const vehiculo = location.state?.vehiculo;

  // Estados locales para editar
  const [placa, setPlaca] = useState(vehiculo?.placa || "");
  const [tipo, setTipo] = useState(vehiculo?.tipo || "");
  const [color, setColor] = useState(vehiculo?.color || "");

  if (!vehiculo) {
    return <p>❌ No se encontró información del vehículo</p>;
  }

  //  Actualizar vehículo
  const handleActualizar = async () => {
    try {
      const token = localStorage.getItem("token");
      const resp = await fetch(`${API_URL}/vehiculos/${vehiculo.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ placa, tipo, color }),
      });

      const data = await resp.json();
      if (!resp.ok) {
        alert("❌ Error actualizando vehículo: " + (data.error || "desconocido"));
        return;
      }

      alert(" Vehículo actualizado correctamente");
      navigate("/actualizar-vehiculos"); // volver a la lista
    } catch (error) {
      console.error("❌ Error actualizando vehículo:", error);
      alert("❌ Hubo un problema al actualizar el vehículo");
    }
  };

  //  Eliminar vehículo
  const handleEliminar = async () => {
    try {
      const token = localStorage.getItem("token");
      const resp = await fetch(`${API_URL}/vehiculos/${vehiculo.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!resp.ok) {
        const data = await resp.json();
        alert("❌ Error eliminando vehículo: " + (data.error || "desconocido"));
        return;
      }

      alert(` Vehículo ${placa} eliminado correctamente`);
      navigate("/actualizar-vehiculos");
    } catch (error) {
      console.error("❌ Error eliminando vehículo:", error);
      alert("❌ Hubo un problema al eliminar el vehículo");
    }
  };

  return (
    <main className={styles.screen}>
      <h2 className={styles.sectionTitle}>Detalle del Vehículo</h2>
      <section className={styles.formulario}>
        <label>
          Tipo:
          <select
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            className={styles.inputField}
          >
            <option value="">Seleccione tipo</option>
            {TIPOS_LISTA.map((op) => (
              <option key={op.value} value={op.value}>
                {op.label}
              </option>
            ))}
          </select>
        </label>

        <label>
          Placa:
          <input
            type="text"
            placeholder="Placa"
            value={placa}
            onChange={(e) => setPlaca(e.target.value.toUpperCase())} // siempre mayúscula
            maxLength={6}
            className={styles.inputField}
          />
        </label>

        <label>
          Color:
          <input
            type="text"
            placeholder="Color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className={styles.inputField}
          />
        </label>
      </section>

      <div className={styles.botonesAcciones}>
        <Button text="Actualizar" variant="secondary" onClick={handleActualizar} />
        <Button text="Eliminar" variant="danger" onClick={handleEliminar} />
        <Button text="Volver" variant="ghost" onClick={() => navigate("/actualizar-vehiculos")} />
      </div>
    </main>
  );
}
