import React from 'react';
import '../styles/PaginaInicio.css'; 
import vision from '../assets/icons/vision.png';
import mision from '../assets/icons/mision.png';
import SliderTecnologias from '../secciones/SliderTecnologias';

const VisionMision = () => {
  return (
    <div className="vision-mision-container"> <SliderTecnologias />
      <div className="vision-container">
       
        <h2>Nuestra Visión</h2>
        <div className="vision-icon">
         
         <img src={vision} alt="Icono de Visión" className="icono-vision" />

        </div>
        <p>
          Ser líderes en la transformación digital de las empresas, proporcionando soluciones de ciberseguridad innovadoras que permitan a nuestros clientes operar con confianza en un entorno digital cada vez más complejo.
        </p>
      </div>
      
      <div className="mision-container">
        <h2>Nuestra Misión</h2>
        <div className="mision-icon">

          <img src={mision} alt="Icono de Misión" className="icono-mision" />

        </div>
        <p>
          Proteger los activos digitales de nuestros clientes mediante el desarrollo de soluciones de seguridad robustas, la implementación de mejores prácticas y la formación continua, garantizando la resiliencia de sus infraestructuras tecnológicas.
        </p>
      </div>
    </div>
  );
};

export default VisionMision;