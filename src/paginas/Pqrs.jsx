import React from "react";
import { useNavigate } from "react-router-dom";

import styles from "../estilos/Pqrs.module.css";

import atrasPng from "../assets/icons/atras_512.png";
import inicioPng from "../assets/icons/inicio.png";

import CardLayout from "../componentes/CardLayout";
import SelectField from "../componentes/SelectField";
import InputField from "../componentes/InputField";
import Button from "../componentes/Button";

// Opciones para el campo Asunto
const ASUNTOS_LISTA = ["Queja", "Petición", "Reclamo", "Sugerencia"];

const Pqrs = () => {
  const navigate = useNavigate();

  // Estados del formulario
  const [nombre, setNombre] = React.useState("");
  const [apellido, setApellido] = React.useState("");
  const [cedula, setCedula] = React.useState("");
  const [telefono, setTelefono] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [asunto, setAsunto] = React.useState("");
  const [redacte, setRedacte] = React.useState("");
  const [archivo, setArchivo] = React.useState(null);  

  // Función para enviar datos
  const handleReservar = async () => {
    try {
      const formData = new FormData();
      formData.append("nombre", nombre);
      formData.append("apellido", apellido);
      formData.append("cedula", cedula);
      formData.append("telefono", telefono);
      formData.append("email", email);
      formData.append("asunto", asunto);
      formData.append("redacte", redacte);
      if (archivo) formData.append("archivo", archivo);

      const response = await fetch("http://localhost:4000/api/pqrs", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Error en la petición: ${response.status}`);
      }

      const data = await response.json();

      //  Mensaje con número de radicado
      alert(` PQRs enviado con número de radicado: ${data.id}`);

      // Limpia el formulario
      setNombre("");
      setApellido("");
      setCedula("");
      setTelefono("");
      setEmail("");
      setAsunto("");
      setRedacte("");
      setArchivo(null);
    } catch (error) {
      console.error("Error al enviar PQRs:", error);
      alert("❌ No se pudo enviar el formulario. Revisa el backend.");
    }
  };

  return (
    <main className={styles.screen}>
      <CardLayout>
        <div className={styles.topButtons}>
          <img
            src={atrasPng}
            alt="Atrás"
            className={styles.iconoSolo}
            onClick={() => navigate("/configuracion")}
          />
          <img
            src={inicioPng}
            alt="Inicio"
            className={styles.iconoSolo}
            onClick={() => navigate("/Home")}
          />
        </div>

        <section className={styles.formulario}>
          {/*  Título sin número autoincremental */}
          <h2 className={styles.sectionTitle}>PQRs</h2>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleReservar();
            }}
          >
            <InputField
              type="text"
              placeholder="Nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
              minLength={2}
              maxLength={50}
            />

            <InputField
              type="text"
              placeholder="Apellido"
              value={apellido}
              onChange={(e) => setApellido(e.target.value)}
              required
              minLength={2}
              maxLength={50}
            />

            <InputField
              type="text"
              placeholder="Cédula"
              value={cedula}
              onChange={(e) => setCedula(e.target.value)}
              required
              minLength={6}
              maxLength={12}
              pattern="[0-9]+"
            />

            <InputField
              type="text"
              placeholder="Teléfono"
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
              required
              minLength={7}
              maxLength={15}
              pattern="[0-9]+"
            />

            <InputField
              type="email"
              placeholder="Correo electrónico"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              maxLength={150}
            />

            <SelectField
              value={asunto}
              onChange={(e) => setAsunto(e.target.value)}
              options={ASUNTOS_LISTA}
              placeholder="Seleccione asunto"
              required
            />

            <InputField
              type="text"
              placeholder="Redacte su solicitud"
              value={redacte}
              onChange={(e) => setRedacte(e.target.value)}
              required
              minLength={10}
              maxLength={1000}
            />

            <div className={styles.fileUpload}>
              <label className={styles.uploadLabel}>
                Adjuntar documento
                <input
                  type="file"
                  onChange={(e) => setArchivo(e.target.files[0])}
                  className={styles.uploadInput}
                  accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                />
              </label>
              {archivo && <p className={styles.fileName}>📎 {archivo.name}</p>}
            </div>

            <div className={styles.actions}>
              <Button text="ENVIAR" variant="primary" type="submit" />
            </div>
          </form>
        </section>
      </CardLayout>
    </main>
  );
};

export default Pqrs;
