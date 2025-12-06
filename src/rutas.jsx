// src/rutas.jsx
import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Importamos las páginas principales
import Bienvenida from './paginas/Bienvenida'
import IniciarSesion from './paginas/IniciarSesion'
import Recuperar from './paginas/Recuperar'
import Registro from './paginas/Registro'
import Terminos from './paginas/Terminos'
import Estacionar from './paginas/Estacionar'
import Reservas from './paginas/Reservas'
import Home from './paginas/Home'
import Vehiculos from './paginas/Vehiculos'
import ConfirmaReserva from './paginas/ConfirmaReserva'
import Configuracion from './paginas/Configuracion'
import Usuario from './paginas/Usuario'
import EditarPerfil from './paginas/Editar_Perfil'
import ActualizarVehiculos from './paginas/ActualizarVehiculos'
import DetalleVehiculo from './paginas/DetalleVehiculo'
import Pqrs from './paginas/Pqrs'
import Costo from './paginas/Costo'
import Pagos from './paginas/Pagos'
import CambiarPassword from './paginas/CambiarPassword'
import Sitio from './paginas/sitio'


import AppLayout from './layouts/AppLayout'


export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Todas las rutas que deben mostrar el botón flotante */}
        <Route element={<AppLayout />}>
          <Route path="/" element={<Bienvenida />} />
          <Route path="/iniciar-sesion" element={<IniciarSesion />} />
          <Route path="/recuperar" element={<Recuperar />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/terminos" element={<Terminos />} />
          <Route path="/estacionar" element={<Estacionar />} />
          <Route path="/reservas" element={<Reservas />} />
          <Route path="/home" element={<Home />} />
          <Route path="/vehiculos" element={<Vehiculos />} />
          <Route path="/confirma-reserva" element={<ConfirmaReserva />} />
          <Route path="/configuracion" element={<Configuracion />} />
          <Route path="/usuario" element={<Usuario />} />
          <Route path="/editar-perfil" element={<EditarPerfil />} />
          <Route path="/actualizar-vehiculos" element={<ActualizarVehiculos />} />
          <Route path="/detalle-vehiculo" element={<DetalleVehiculo />} />
          <Route path="/pqrs" element={<Pqrs />} />
          <Route path="/costo" element={<Costo />} />
          <Route path="/pagos" element={<Pagos />} />
          <Route path="/cambiar-password" element={<CambiarPassword />} />
          <Route path="/sitio" element={<Sitio />} />
          
        </Route>
      </Routes>
    </BrowserRouter>
  )
}