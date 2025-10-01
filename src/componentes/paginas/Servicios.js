import React, { useEffect } from 'react';
import { ReactTyped } from "react-typed";
import PaginaServicios from './paginaservicios/Paginaservicios';
import Footer from '../secciones/Footer';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Servicios = ()=> {
 useEffect(() => {
    AOS.init({
      duration: 1500,
      once: false,
      mirror: true,
      offset: 120
    });}, []);

  return (
    <div className='servicioscontent'>
      
       <div className='Servicios'> 
      <h1 className='Servicios_h2'>Servicios <ReactTyped
    strings={["Profesionales","Innovadores", "Que Impulsan tu Negocio"]}
    typeSpeed={75}
    backSpeed={150}
     backDelay={1000} 
    loop
    smartBackspace={true}
  /></h1>

  
      <p style={{color:'#6b6a68ff'}}>¡Transformamos la tecnología en soluciones estratégicas para tu empresa!</p>

      </div>
      <PaginaServicios/>
<div className='Footerservicios' data-aos="fade-down"  > 
      <Footer />
      </div>
      
    </div>
    
  );
}

export default Servicios;   