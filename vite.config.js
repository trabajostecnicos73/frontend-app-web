// vite.config.js

// Importamos la función para definir configuración de Vite
import { defineConfig } from 'vite'

// Importamos el plugin de React para soporte JSX y Fast Refresh
import react from '@vitejs/plugin-react'

// Importamos el plugin PWA para convertir la app en Progressive Web App
import { VitePWA } from 'vite-plugin-pwa'

// Exportamos la configuración de Vite
export default defineConfig({
  // Registramos los plugins que usará Vite
  plugins: [
    // Plugin de React
    react(),
    // Plugin de PWA
    VitePWA({
      // Tipo de registro del Service Worker: auto actualiza cuando hay cambios
      registerType: 'autoUpdate',

      // Archivos adicionales que se incluirán como assets estáticos
      includeAssets: ['favicon.ico', 'robots.txt', 'apple-touch-icon.png'],

      // Manifest de la aplicación (metadatos para PWA)
      manifest: {
        // Nombre completo de la app
        name: 'SmartParking',
        // Nombre corto (se usa en la instalación)
        short_name: 'SmartParking',
        // Descripción visible en algunos dispositivos
        description: 'Aplicación de parqueadero inteligente para Colombia',
        // Color del tema de la PWA (barra del navegador en móviles)
        theme_color: '#0A74DA',
        // Color de fondo de la PWA
        background_color: '#FFFFFF',
        // Orientación preferida
        orientation: 'portrait',
        // Modo de visualización (standalone se ve como app nativa)
        display: 'standalone',
        // Página de inicio preferida
        start_url: '/',
        // Idioma principal
        lang: 'es-CO',
        // Íconos en diferentes tamaños para la PWA
        icons: [
          {
            src: 'icons/icon-192.png', // Ruta del ícono 192x192
            sizes: '192x192',          // Tamaño del ícono
            type: 'image/png',         // Tipo de imagen
            purpose: 'any maskable'    // Propiedad para máscara en iOS
          },
          {
            src: 'icons/icon-512.png', // Ruta del ícono 512x512
            sizes: '512x512',          // Tamaño del ícono
            type: 'image/png',         // Tipo de imagen
            purpose: 'any maskable'    // Propiedad para máscara en iOS
          }
        ]
      },

      // Configuración del Service Worker generado
      workbox: {
        // Patrón de archivos a cachear (JS, CSS, imágenes y fuentes)
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webp}']
      },

      // Opciones de desarrollo para probar PWA
      devOptions: {
        enabled: true // Habilitamos el SW en desarrollo
      }
    })
  ],

  // Ajustes del servidor de desarrollo
  server: {
    port: 5173 // Puerto para el dev server
  }
})
