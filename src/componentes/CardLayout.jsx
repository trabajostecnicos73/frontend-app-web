// src/componentes/CardLayout.jsx
import React from 'react'
import styles from '../estilos/CardLayout.module.css'

export default function CardLayout({ children }) {
  return (
    <section className={styles.card}>
      {children}
    </section>
  )
}
