import styles from "../estilos/ButtonIcon.module.css";

export default function ButtonIcon({ icon, label, value, onClick, variant = "horizontal" }) {
  return (
    <button
      className={
        variant === "vertical" ? styles.buttonVertical : styles.buttonHorizontal
      }
      onClick={onClick}
    >
      <div className={styles.iconWrapper}>{icon}</div>
      <div
        className={
          variant === "vertical"
            ? styles.textWrapperVertical
            : styles.textWrapperHorizontal
        }
      >
        <span className={styles.label}>{label}</span>
        <span className={styles.value}>{value}</span>
      </div>
    </button>
  );
}
