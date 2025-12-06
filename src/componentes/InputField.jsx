// src/componentes/InputField.jsx
import React from 'react'
import styles from '../estilos/InputField.module.css'

export default function InputField({ type, placeholder, value, onChange, ...props }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className={styles.input}
      value={value}
      onChange={onChange}
      {...props}   // 👈 aquí se pasan todas las restricciones extra
    />
  )
}
