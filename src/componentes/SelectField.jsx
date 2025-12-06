import React from "react";
import styles from "../estilos/SelectField.module.css";

export default function SelectField({ value, onChange, options, placeholder }) {
  return (
    <div className={styles.selectWrapper}>
      <select
        value={value}
        onChange={onChange}
        className={styles.selectField}
      >
        <option value="">{placeholder}</option>
        {options.map((opt, index) => (
          <option key={index} value={opt}>
            {opt}
          </option>
        ))}
      </select>

      {/* Flecha SVG personalizada */}
      <svg
        className={styles.selectArrow}
        viewBox="0 0 24 24"
      >
        <path d="M7 10l5 5 5-5H7z" />
      </svg>
    </div>
  );
}
