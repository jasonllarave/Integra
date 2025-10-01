import React from 'react';
import '../../styles/PaginaServicios.css';

import ws from '../../assets/img/ws.png';
import pa from '../../assets/img/pa.png';
import vp from '../../assets/img/vp.png';
import ip from '../../assets/img/ip.png';
import dn from '../../assets/img/dn.png';
import mi from '../../assets/img/mi.png';

const imagenes = [
  { src: ws , alt: 'Hikcentral' },
  { src: pa, alt: 'pa' },
  { src: vp, alt: 'vp' },
  { src: ip, alt: 'ip' },
  { src: mi, alt: 'mi' },
  { src: dn, alt: 'dn' },
];

function SliderRed() {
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

export default SliderRed;