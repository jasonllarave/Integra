import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import '../../styles/PaginasInicio.css';

function FormularioContacto({ onClose }) {
  const form = useRef();
  const [mostrarNotificacion, setMostrarNotificacion] = useState(false);
  const [tipoNotificacion, setTipoNotificacion] = useState(''); // 'exito' o 'error'
  const [mensajeNotificacion, setMensajeNotificacion] = useState('');
  
  const mostrarNotificacionExito = () => {
    setTipoNotificacion('exito');
    setMensajeNotificacion('Cotización enviada con éxito');
    setMostrarNotificacion(true);
    
    // Ocultar la notificación después de 5 segundos
    setTimeout(() => {
      setMostrarNotificacion(false);
      // Cerrar el formulario después de mostrar la notificación
      setTimeout(() => onClose && onClose(), 500);
    }, 5000);
  };
  
  const mostrarNotificacionError = (mensaje) => {
    setTipoNotificacion('error');
    setMensajeNotificacion(mensaje);
    setMostrarNotificacion(true);
    
    // Ocultar la notificación después de 5 segundos
    setTimeout(() => {
      setMostrarNotificacion(false);
    }, 5000);
  };
  
  const enviarFormulario = (e) => {
    e.preventDefault();
    emailjs.sendForm(
      "service_t0d8oba",
      "template_hd9qyss",
      form.current,
      "1qrciT9U8886jkZGQ"
    )
    .then(() => {
      mostrarNotificacionExito();
      e.target.reset();
    })
    .catch((error) => {
      mostrarNotificacionError("Error al enviar: " + error.text);
    });
  };

  return (
    <>
      {mostrarNotificacion && (
        <div className={`notificacion ${tipoNotificacion}`}>
          <div className="notificacion-contenido">
            <span className="notificacion-icono">
              {tipoNotificacion === 'exito' ? '✓' : '!'}
            </span>
            <span className="notificacion-mensaje">{mensajeNotificacion}</span>
          </div>
          <div className="notificacion-barra"></div>
        </div>
      )}
      
      <form ref={form} onSubmit={enviarFormulario} className="formulario2">
        <h2>¿NECESITAS UNA COTIZACIÓN?</h2>
        <p>Contáctanos, estamos aquí para ayudarte.</p>
        <div className="grupo-doble2">
          <input type="text" name="nombre" placeholder="Nombres " required />
          <input type="text" name="empresa" placeholder="Empresa " required />
        </div>
        <div className="grupo-doble2">
          <input type="text" name="telefono" placeholder="Número de Celular " required />
          <input type="email" name="correo" placeholder="Correo Electrónico " required />
        </div>
       <div className="intereses2">
  <p className="interesestitle">¿En qué servicio estás interesado?</p>
  
  <div className="checkboxes-fila">
    <div className="checkbox-item">
      <input type="checkbox" name="servicio" id="desarrollo-web" value="Desarrollo Web" style={{backgroundColor:'red'}} className="checkbox-hidden" />
      <label htmlFor="desarrollo-web" className="checkbox-label">
        <span className="checkbox-custom"></span>
        Desarrollo Web
      </label>
    </div>
    
    <div className="checkbox-item">
      <input type="checkbox" name="servicio" id="marketing" value="Anuncios redes" className="checkbox-hidden" />
      <label htmlFor="marketing" className="checkbox-label">
        <span className="checkbox-custom"></span>
        Marketing
      </label>
    </div>
  </div>
  
  <div className="checkboxes-fila">
    <div className="checkbox-item">
      <input type="checkbox" name="servicio" id="conexion-red" value="Manejo de redes" className="checkbox-hidden" />
      <label htmlFor="conexion-red" className="checkbox-label">
        <span className="checkbox-custom"></span>
        Conexión de red
      </label>
    </div>
    
    <div className="checkbox-item">
      <input type="checkbox" name="servicio" id="otros" value="Posicionamiento Google" className="checkbox-hidden" />
      <label htmlFor="otros" className="checkbox-label">
        <span className="checkbox-custom"></span>
        Otros
      </label>
    </div>
  </div>
</div>
        <button type="submit" className="boton-enviar2">
          Solicitar Cotización →
        </button>
      </form>
    </>
  );
}

export default FormularioContacto;