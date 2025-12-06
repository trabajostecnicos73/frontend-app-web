import { TIPOS_VEHICULO } from "./tiposVehiculo.js";

/**
 * Normaliza un valor de tipo de vehículo a uno válido del catálogo TIPOS_VEHICULO.
 * Esto evita errores por mayúsculas/minúsculas o variantes de escritura.
 */
export function normalizarTipo(tipo) {
  if (!tipo) return null;

  const t = tipo.trim().toLowerCase();

  if (["moto", "motocicleta"].includes(t)) return TIPOS_VEHICULO.MOTO;
  if (["vehiculo pequeño", "vehículo pequeño", "pequeño"].includes(t)) return TIPOS_VEHICULO.PEQUENO;
  if (["otros", "otros vehiculos"].includes(t)) return TIPOS_VEHICULO.OTROS;

  // Si ya coincide con el catálogo, lo devuelve tal cual
  return tipo;
}
