import React, {useEffect} from 'react';
import CardSostenibilidad from '../Cards/CardSostenibilidad';
import '../styles/Sostenibilidad.css'
import VideoComp from '../paginas/paginasinicio/VideoComp';
import AOS from 'aos';
import 'aos/dist/aos.css';//import aos para animaciones de scroll
import sost from '../../componentes/assets/img/sost.jpg';
import FooterSostenibilidad from './FooterSostenibilidad';






function Sostenibilidad() {

  useEffect(() => {
      AOS.init({
        duration: 1500,
        once: false,
        mirror: true,
        offset: 120
      });
  
      const handleScroll = () => {
        AOS.refresh();
      };
  
      window.addEventListener('scroll', handleScroll);
  
      // Limpiar el evento al desmontar
      return () => {
        window.removeEventListener('scroll', handleScroll);
      };
    }, []);
    
  return (
    <div className='Sostenibilidad' >
      <h1 className='Sostenibilidad-h11' data-aos="fade-down">Sostenibilidad</h1>
      <img src={sost} className='imgsos'/>
      {/* <p className='subsos' data-aos="fade-up" >Información sobre nuestras prácticas sostenibles.</p> */}
      
      <CardSostenibilidad data-aos="fade-up"/> 
      <VideoComp/>
   <FooterSostenibilidad/>
    </div>
  );
}

export default Sostenibilidad;  