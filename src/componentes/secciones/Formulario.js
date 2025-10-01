import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import '../../componentes/styles/PaginaInicio.css';

function FormularioContacto() {
  const form = useRef();

  const enviarFormulario = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_t0d8oba",
      "template_hd9qyss",
      form.current,
      "1qrciT9U8886jkZGQ"
    )
    .then(() => alert(" Cotización enviada con éxito"))
    .catch((error) => alert(" Error al enviar: " + error.text));

    e.target.reset();
  };

  return (
    <form ref={form} onSubmit={enviarFormulario} className="formulario">
      <h2>¿NECESITAS UNA COTIZACIÓN?</h2>
      <p>Contáctanos, estamos aquí para ayudarte.</p>

      <div className="grupo-doble">
        <input type="text" name="nombre" placeholder="Nombres *" required />
        <input type="text" name="empresa" placeholder="Empresa *" required />
      </div>

      <div className="grupo-doble">
        <input type="text" name="telefono" placeholder="Número de Celular *" required />
        <input type="email" name="correo" placeholder="Correo Electrónico *" required />
      </div>

      <div className="intereses">
        <p>¿En qué servicio estás interesado?</p>
        <label><input type="checkbox" name="servicio" value="Desarrollo Web" /> Desarrollo Web</label>
        <label><input type="checkbox" name="servicio" value="Anuncios redes" /> Anuncios redes</label>
        <label><input type="checkbox" name="servicio" value="Manejo de redes" /> Manejo de redes</label>
        <label><input type="checkbox" name="servicio" value="Posicionamiento Google" /> Posicionamiento Google</label>
      </div>

      <button type="submit" className="boton-enviar">
        Solicitar Cotización →
      </button>
    </form>
  );
}

export default FormularioContacto;

