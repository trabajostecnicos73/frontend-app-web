// src/componentes/ThemeToggle.jsx
import React, { useEffect, useState, useRef } from 'react'
import styles from '../estilos/ThemeToggle.module.css'

export default function ThemeToggle() {
  const [theme, setTheme] = useState('light')
  const [position, setPosition] = useState({ x: 24, y: 24 })
  const dragging = useRef(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'))
  }

  // 🖱️ Mouse events
  const handleMouseDown = () => {
    dragging.current = true
  }

  const handleMouseUp = () => {
    dragging.current = false
  }

  const handleMouseMove = (e) => {
    if (dragging.current) {
      const maxX = window.innerWidth - 48
      const maxY = window.innerHeight - 48
      const newX = Math.min(Math.max(e.clientX - 24, 0), maxX)
      const newY = Math.min(Math.max(e.clientY - 24, 0), maxY)
      setPosition({ x: newX, y: newY })
    }
  }

  // 📱 Touch events
  const handleTouchStart = () => {
    dragging.current = true
  }

  const handleTouchEnd = () => {
    dragging.current = false
  }

  const handleTouchMove = (e) => {
    if (dragging.current && e.touches.length === 1) {
      const touch = e.touches[0]
      const maxX = window.innerWidth - 48
      const maxY = window.innerHeight - 48
      const newX = Math.min(Math.max(touch.clientX - 24, 0), maxX)
      const newY = Math.min(Math.max(touch.clientY - 24, 0), maxY)
      setPosition({ x: newX, y: newY })
    }
  }

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
    window.addEventListener('touchmove', handleTouchMove)
    window.addEventListener('touchend', handleTouchEnd)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', handleTouchEnd)
    }
  }, [])

  return (
    <button
      className={styles.toggle}
      onClick={toggleTheme}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
      style={{ left: `${position.x}px`, top: `${position.y}px` }}
    >
      {theme === 'light' ? '🌞' : '🌙'}
    </button>
  )
}
