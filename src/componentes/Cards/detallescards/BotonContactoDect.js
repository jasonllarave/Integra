import React, { useState, useRef } from "react";
import btnconocenos from "../../assets/icons/btnconocenos.png";
import FormularioContacto from "../../paginas/paginasinicio/FormularioContacto";
import '../../styles/Sostenibilidad.css';

function BotonContacto() {
  const [mostrarFormularioContacto, setMostrarFormularioContacto] = useState(false);
  const formularioRef = useRef(null);

  const manejarClickContacto = () => {
    const nuevoEstado = !mostrarFormularioContacto;
    setMostrarFormularioContacto(nuevoEstado);
    
    // Si estamos mostrando el formulario, hacemos scroll hasta él
    if (nuevoEstado) {
      // Pequeño retraso para asegurar que el formulario se ha renderizado antes de hacer scroll
      setTimeout(() => {
        if (formularioRef.current) {
          formularioRef.current.scrollIntoView({ 
            behavior: 'smooth',
            block: 'center'
          });
        }
      }, 100);
    }
  };

  const cerrarFormulario = () => {
    setMostrarFormularioContacto(false);
  };

  return (
    <div className="boton-contacto">
      <div className='containercontacto2'>
        <button className='contactodet' onClick={manejarClickContacto}>
          <img src={btnconocenos} alt="Icono-Conocenos" className="imgcontacto2" /> 
          <span className='textocontactodet'>Contactenos</span>
        </button>
      </div>
      
      {mostrarFormularioContacto && (
        <div ref={formularioRef} className="formulario-overlay">
          <div className="formulario-container">
            <button 
              className="cerrar-formulario" 
              onClick={cerrarFormulario}
            >
              ×
            </button>
            <FormularioContacto onClose={cerrarFormulario} />
          </div>
        </div>
      )}
    </div>
  );
}

export default BotonContacto;