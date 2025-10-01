import React from 'react';
import '../../styles/PaginaServicios.css';

import vm from '../../assets/img/vm.png';
import fr from '../../assets/img/fr.png';
import ka from '../../assets/img/ka.png';
import az from '../../assets/img/az.png';
import nm from '../../assets/img/nm.png';
import mt from '../../assets/img/mt.png';

const imagenes = [
  { src: vm , alt: 'Hikcentral' },
  { src: fr, alt: 'Mikrotik' },
  { src: ka, alt: 'Desarrollo Web' },
  { src: az, alt: 'Ciberseguridad' },
  { src: mt, alt: 'mt' },
  { src: nm, alt: 'js' },
];

function SliderCiber() {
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

export default SliderCiber;