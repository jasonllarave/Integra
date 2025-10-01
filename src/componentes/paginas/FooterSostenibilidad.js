import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ajuste from'../assets/icons/ajuste.png';
import alojamiento from '../assets/icons/alojamiento.png';
import toma from '../assets/icons/toma.png';

export default function FooterSostenibilidad(){
  const settings = {
    dots: true,             // puntos de navegación
    infinite: true,         // bucle infinito
    speed: 200,             // velocidad de transición
    slidesToShow: 1,        // cuántas imágenes mostrar a la vez
    slidesToScroll: 1,      // cuántas pasar cada vez
    autoplay: true,         // reproducir automático
    autoplaySpeed: 3000,    // cada 3 segundos
    arrows: false           // sin flechas
  };
    return (
<div>
    
     <div className="footersost">
        <h1 className="footersost_h1">
           Transformación hacia lo sostenible
        </h1>
    <p> Cuidamos hoy lo que amamos para el mañana. Nuestra misión es proteger 
        lo esencial sin comprometer el futuro!</p>
    </div>  


<div className="slider-foot">

<Slider {...settings}>
   <div>
    <img src= {ajuste} className="icono" />
    <p className="texto-icon">Economia circular, vida sostenible</p></div>

     <div>
        <img src= {alojamiento} className="icono" style={{ marginLeft:'210px'}} />
        <p className="texto-icon">Más que servicios, una causa sostenible</p></div>

       <div>
        <img src= {toma} className="icono"  />
        <p className="texto-icon">Avanzamos cuidando lo esencial</p></div>
</Slider>

    </div>

</div>



    )

}