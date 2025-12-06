export const TIPOS_VEHICULO = {
  MOTO: "Motocicleta",
  PEQUENO: "Vehiculo pequeño",
  OTROS: "Otros vehiculos",
};

export const TIPOS_LISTA = Object.values(TIPOS_VEHICULO);

export const CAPACIDADES = {
  [TIPOS_VEHICULO.MOTO]: 100,
  [TIPOS_VEHICULO.PEQUENO]: 300,
  [TIPOS_VEHICULO.OTROS]: 100,
};
