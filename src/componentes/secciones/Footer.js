import React, { useState, useRef } from 'react';
import Lottie from 'lottie-react';
import animacionFooter from '../assets/animaciones/animacionFooter.json';
import '../styles/PaginaInicio.css';
import conexion from '../assets/animaciones/conexion.json';
import btnconocenos from '../assets/icons/btnconocenos.png';
import { ReactTyped } from "react-typed";
import Formulario from '../secciones/Formulario';
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt, FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import VideoIni from '../paginas/VideoIni';

function Footer() {
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const formularioRef = useRef(null);

  // Mismo comportamiento que en PaginaInicio
  const handleConocenosClick = () => {
    const nuevoEstado = !mostrarFormulario;
    setMostrarFormulario(nuevoEstado);

    if (nuevoEstado) {
      setTimeout(() => {
        if (formularioRef.current) {
          formularioRef.current.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }
      }, 100);
    }
  };

  const handleCerrarFormulario = () => {
    setMostrarFormulario(false);
    
  };

  return (
    <div className="footer-content">
      <footer className="footer">
        <div className="footer-lottie-container">
          <Lottie animationData={animacionFooter} loop={true} className="footer-lottie" />
          <VideoIni />
          <h2 className="titulo-Footer">
            ¡Desarrollamos Soluciones,
            <ReactTyped
              strings={["Protegemos tu Camino!"]}
              typeSpeed={75}
              backSpeed={150}
              backDelay={1000}
              loop
              smartBackspace={true}
            />
          </h2>
        </div>

        <div className="btnconocenos-container">
          <button
            className="btnconocenos"
            onClick={handleConocenosClick}
            aria-expanded={mostrarFormulario}
            aria-controls="formulario-footer"
          >
            <img src={btnconocenos} alt="Icono-Conocenos" className="imgconocenos" />
            <span className="textoconocenos">Conócenos</span>
          </button>
        </div>

        {/* Formulario con ref y botón de cerrar */}
        <div ref={formularioRef} className="contenedor-formulario">
          {mostrarFormulario && (
            <div className="formulario-wrapper">
              <button
                className="btn-cerrar-formulario2"
                onClick={handleCerrarFormulario}
                aria-label="Cerrar formulario"
              >
                ×
              </button>
              <Formulario />
            </div>
          )}
        </div>

        <div className="footer-items">
          <div className="footer-lottie-container2">
            <Lottie animationData={conexion} loop={true} className="footer-lottie2" />
            <h2 className="titulo-Footer2">Contacto</h2>
          </div>

          <div className="footer-itemuno">
            <FaMapMarkerAlt className="footer-icon" />
            <h3>Calle 145 #7B-45</h3>
            <p>Ubicación</p>
          </div>

          <div className="footer-itemdos">
            <FaEnvelope className="footer-icon" />
            <h3>info@integrasas.com</h3>
            <p>Correo Electrónico</p>
          </div>

          <div className="footer-itemtres">
            <FaPhoneAlt className="footer-icon" />
            <h3>+57 300 000 0000</h3>
            <p>Teléfono</p>
          </div>
        </div>

        <div className="footer-social">
          <FaFacebookF />
          <FaInstagram />
          <FaYoutube />
        </div>

        <p className="footer-text" style={{color:'#bda75eff'}}>
          © 2025 Integra S.A.S - Todos los derechos reservados Camilo Llarave.
        </p>
      </footer>
    </div>
  );
}

export default Footer;

