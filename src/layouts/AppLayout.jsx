// src/layouts/AppLayout.jsx
import React from 'react'
import { Outlet } from 'react-router-dom'
import ThemeToggle from '../componentes/ThemeToggle'

export default function AppLayout() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Botón flotante global */}
      <ThemeToggle />

      {/* Aquí se renderizan las páginas hijas */}
      <Outlet />
    </div>
  )
}
