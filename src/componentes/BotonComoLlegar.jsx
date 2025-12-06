// src/componentes/BotonComoLlegar.jsx
import Button from "./Button";

export default function BotonComoLlegar() {
  const abrirMapa = () => {
    window.open("https://www.google.com/maps?q=Casa+Dann+Carlton+Hotel+Bogotá", "_blank");
  };

  return (
    <Button text="Cómo llegar" onClick={abrirMapa} variant="primary" />
  );
}
