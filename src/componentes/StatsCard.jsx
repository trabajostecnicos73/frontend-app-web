// src/componentes/StatsCard.jsx
// src/componentes/StatsCard.jsx
import styles from "../estilos/StatsCard.module.css";

export default function StatsCard({ icon, title, value }) {
  return (
    <div className={styles.card}>
      <div className={styles.iconWrapper}>{icon}</div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.value}>{value}</p>
    </div>
  );
}
