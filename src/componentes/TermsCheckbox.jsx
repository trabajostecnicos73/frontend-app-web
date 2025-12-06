// src/componentes/TermsCheckbox.jsx
import React from 'react'
import styles from '../estilos/TermsCheckbox.module.css'

export default function TermsCheckbox({ checked, onChange }) {
  return (
    <div className={styles.terminosWrap}>
      <label className={styles.terminos}>
        <input
          type="checkbox"
          className={styles.checkbox}
          checked={checked}
          onChange={onChange}
        />
        <a href="/terminos" className={styles.linkTerminos}>
          Acepto términos y condiciones
        </a>
      </label>
    </div>
  )
}

