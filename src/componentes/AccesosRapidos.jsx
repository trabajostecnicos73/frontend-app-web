// src/componentes/AccesosRapidos.jsx
import { useNavigate } from "react-router-dom";
import Button from "./Button";
import styles from "../estilos/AccesosRapidos.module.css";

export default function AccesosRapidos() {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <Button text="Reserva" onClick={() => navigate("/reservas")} />
      <Button text="Pago" onClick={() => navigate("/pagos")} />
      <Button text="Notificación" onClick={() => navigate("/notificaciones")} />
    </div>
  );
}
