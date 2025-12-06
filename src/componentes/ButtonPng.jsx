import React from "react"
import styles from "../estilos/ButtonPng.module.css"

export default function ButtonPng({ text, icon, onClick, disabled = false, className = "" }) {
  return (
    <button 
      className={`${styles.btn} ${className}`}  // combina estilos internos con externos
      onClick={onClick} 
      disabled={disabled}
    >
      {/* Renderiza la imagen solo si se pasa como prop */}
      {icon && (
        <img 
          src={icon} 
          alt="icono" 
          className={styles.icon}
        />
      )}
      <span>{text}</span>
    </button>
  )
}
