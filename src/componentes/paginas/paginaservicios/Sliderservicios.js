import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import img1 from "../../assets/img/slider1.jpg";
import img2 from "../../assets/img/slider2.jpg";
import img3 from "../../assets/img/slider3.jpg";
import '../../styles/PaginaServicios.css';

const SliderServicios = () => {
  const settings = {
    dots: true,             // puntos de navegación
    infinite: true,         // bucle infinito
    speed: 200,             // velocidad de transición
    slidesToShow: 1,        // cuántas imágenes mostrar a la vez
    slidesToScroll: 1,      // cuántas pasar cada vez
    autoplay: true,         // reproducir automático
    autoplaySpeed: 2500,    // cada 3 segundos
    arrows: false           // sin flechas
  };

  return (
    <div className="slider1" >
      <Slider {...settings}>
        <div className="slide-item">
          <img className="imgslider1" src={img1} alt="Slide 1"  />
          <p >¿Buscas llevar tu idea al siguiente nivel? 
                      
           </p>
          
        </div>
        <div className="slide-item">
          <img className="imgslider2" src={img2} alt="Slide 2"  />
          <p  >¿Quieres transformar tu visión en una experiencia digital única? </p>
        </div>
        <div className="slide-item">
          <img className="imgslider3" src={img3} alt="Slide 3"  />
          <p  >¿Listo para hacer crecer tu proyecto?  </p>
        </div>
      </Slider>
    </div>
  );
};

export default SliderServicios;
