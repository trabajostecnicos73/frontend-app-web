
// src/componentes/Button.jsx
import React from 'react'
import styles from '../estilos/Button.module.css'

export default function Button({ text, onClick, type = 'button', variant = 'primary', disabled }) {
  return (
    <button
      type={type}
      className={`${styles.btn} ${styles[variant]}`}
      onClick={onClick}
      disabled={disabled}
    >
      {text}
    </button>
  )
}
