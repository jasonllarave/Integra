import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ajuste from'../../assets/icons/ajuste.png';
import alojamiento from '../../assets/icons/alojamiento.png';
import toma from '../../assets/icons/toma.png';
import BotonContactoDect from '../../Cards/detallescards/BotonContactoDect';
import '../../styles/Sostenibilidad.css';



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
    
     <div className="footersostDetall"> 
        <h1 className="footersostDetall_h1">
           Transformación hacia lo sostenible
           
        </h1><BotonContactoDect/>
    <p> Cuidamos hoy lo que amamos para el mañana. Nuestra misión es proteger 
        lo esencial sin comprometer el futuro!</p>
    </div>  


<div className="slider-footDet">

<Slider {...settings}>
   <div>
    <img src= {ajuste} className="iconoDet" />
    <p className="texto-iconDet">Economia circular, vida sostenible</p></div>

     <div>
        <img src= {alojamiento} className="iconoDet" style={{ marginLeft:'2.7rem'}} />
        <p className="texto-iconDet">Más que servicios, una causa sostenible</p></div>

       <div>
        <img src= {toma} className="iconoDet"  />
        <p className="texto-iconDet">Avanzamos cuidando lo esencial</p></div>
</Slider>

    </div>

</div>



    )

}