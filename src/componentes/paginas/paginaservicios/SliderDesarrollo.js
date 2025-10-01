import React from 'react';
import '../../styles/PaginaServicios.css';

import Vue from '../../assets/img/Vue.png';
import nod from '../../assets/img/nod.png';
import code from '../../assets/img/code.png';
import mongo from '../../assets/img/mongo.png';
import js from '../../assets/img/js.png';
import ty from '../../assets/img/ty.png';

const imagenes = [
  { src: Vue, alt: 'Hikcentral' },
  { src: nod, alt: 'Mikrotik' },
  { src: code, alt: 'Desarrollo Web' },
  { src: mongo, alt: 'Ciberseguridad' },
  { src: ty, alt: 'ty' },
  { src: js, alt: 'js' },
];

function SliderDesarrollo() {
  // Duplicamos el array de imágenes
  const imagenesDuplicadas = [...imagenes, ...imagenes];

  return (
    <div className="sliderdesarrollo">
      <div className="sliderdesatrack">
        {imagenesDuplicadas.map((img, index) => (
          <div className="slideitemdes" key={index}>
            <img src={img.src} alt={img.alt} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default SliderDesarrollo;