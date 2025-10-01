import React from 'react';
import '../styles/SliderTecnologias.css';

import hik from '../assets/img/hik.png';
import mikrotik from '../assets/img/mikrotik.png';
import desarrollo from '../assets/img/desarrollo.png';
import ciberseguridad from '../assets/img/ciberseguridad.png';

const imagenes = [
  { src: hik, alt: 'Hikcentral' },
  { src: mikrotik, alt: 'Mikrotik' },
  { src: desarrollo, alt: 'Desarrollo Web' },
  { src: ciberseguridad, alt: 'Ciberseguridad' },
];

function SliderTecnologias() {
  // Duplicamos el array de imágenes
  const imagenesDuplicadas = [...imagenes, ...imagenes];

  return (
    <div className="slider-container">
      <div className="slider-track">
        {imagenesDuplicadas.map((img, index) => (
          <div className="slide-item" key={index}>
            <img src={img.src} alt={img.alt} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default SliderTecnologias;


