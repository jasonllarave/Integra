import React from "react";
import content from "../assets/img/content.jpg";
import contentVideo from '../assets/animaciones/contentVideo.mp4';
import "../styles/PaginaInicio.css";

function TextoInicio() {
  return (
    <div className="texto-inicio">
      <div className="texto-contenido">
        
        <p className="texto-parrafo" style={{color: '#1a0c02ff'}}>
          <p className="texto-titulo" style={{color: '#1a0c02ff'}} >Recursos </p>
        <span style={{color: '#ff6600'}}>"Aquí </span>   encontrarás recursos que potencian tu conocimiento y te acercan a las tendencias más actuales en tecnología. Nuestra misión es brindarte herramientas innovadoras en desarrollo web, redes y ciberseguridad, para que puedas fortalecer tus proyectos, optimizar procesos y mantenerte siempre un paso adelante en la era digital. Cada recurso está diseñado para inspirarte, guiarte y ayudarte a construir soluciones sólidas que respondan a los desafíos tecnológicos de hoy y del mañana."
      </p>
      </div>

<div className="contenedor-video">
        <video autoPlay loop muted playsInline>
          <source src={contentVideo} type="video/mp4" />
          Tu navegador no soporta videos HTML5.
        </video>
      </div>

      <div className="contenedor-imagen">
        <img src={content} alt="Recursos" />
      </div>
    </div>
  );
}

export default TextoInicio;
