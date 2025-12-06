// src/componentes/HeaderIcon.jsx
import React from 'react'
import styles from '../estilos/HeaderIcon.module.css'

export default function HeaderIcon() {
  return (
    <div className={styles.iconWrap}>
      <img
        src="/icons/icon-192.png"
        alt="SmartParking"
        className={styles.iconImg}
        width={56}
        height={56}
      />
    </div>
  )
}
