import React, { useState, useRef } from 'react';
import Lottie from 'lottie-react';
import animacionCiberseguridad from '../assets/animaciones/ciberseguridad.json';
import '../styles/PaginaInicio.css'; 
import CardsInicioPagina from '../Cards/CardsPaginaInicio';
import InfoInicio from '../secciones/InfoInicio';

import TextoInicio from '../secciones/TextoInicio';
import Footer from '../secciones/Footer';
import btnconocenos from '../assets/icons/btnconocenos.png';
import Formulario from '../secciones/Formulario';
import VisionMision from '../paginas/VisionMision';
import FaqInicio from '../paginas/FaqInicio';

function PaginaInicio() {
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const formularioRef = useRef(null);

  // Función para manejar el clic en el botón "Conócenos"
  const handleConocenosClick = () => {
    const nuevoEstado = !mostrarFormulario;
    setMostrarFormulario(nuevoEstado);
    
    // Si estamos mostrando el formulario, hacemos scroll después de un breve retraso
    if (nuevoEstado) {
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

  // Función para cerrar el formulario
  const handleCerrarFormulario = () => {
    setMostrarFormulario(false);
    // Opcional: hacer scroll hacia arriba al cerrar el formulario
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pagina-inicio">
      <h1>Bienvenido a Integra S.A.S</h1>
      
      <div className="contenedor-boton-inicio">
        <button 
          className='btnconocenos'
          onClick={handleConocenosClick}
          aria-expanded={mostrarFormulario}
          aria-controls="formulario-seccion"
        >
          <img src={btnconocenos} alt="Icono-Conocenos" className="imgconocenos" />
          <span className="textoconocenos">Conócenos</span>
        </button>
      </div>
      
      <div ref={formularioRef} className="contenedor-formulario">
        {mostrarFormulario && (
          <div className="formulario-wrapper">
            <button 
              className="btn-cerrar-formulario"
              onClick={handleCerrarFormulario}
              aria-label="Cerrar formulario"
            >
              ×
            </button>
            <Formulario />
          </div>
        )}
      </div>
      
      <Lottie animationData={animacionCiberseguridad} loop className="animacion-lottie" />
       
      <p className='parrafo-p' style={{ color:'#3f3e3cff', fontSize: '30px', lineHeight:'3rem' }}>
  <span style={{color: '#ff6600'}}>Conectamos</span> tu empresa con seguridad, innovación y tecnología que genera confianza.
</p>
            
      <CardsInicioPagina />
      <InfoInicio />
      
      <VisionMision />
      
      <TextoInicio />
      <FaqInicio />
      <Footer/>   
    </div>
  );
}

export default PaginaInicio;
    


