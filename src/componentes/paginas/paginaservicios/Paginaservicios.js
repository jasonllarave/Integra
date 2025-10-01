import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';//import aos para animaciones de scroll
import '../../styles/PaginaServicios.css';
import { ReactTyped } from "react-typed"; //import typed para animar titulos
import dweb from '../../assets/img/dweb.png';
import Ciber from '../../assets/img/Ciber.jpg';
import Conect from '../../assets/img/Conect.jpg';

import {ListaServicios, ListaServiciosCiber, ListaServiciosRed} from './Listaservicios';
import SliderDesarrollo from '../../paginas/paginaservicios/SliderDesarrollo'
import SliderCiber from '../../paginas/paginaservicios/SliderCiber';
import sliderRed  from '../../paginas/paginaservicios/SliderRed';
import {Servicios, Servicios1, Servicios2, ServiciosCiber, ServiciosCiber1, ServiciosCiber2, ServiciosRed, ServiciosRed1,ServiciosRed2} from './ServiciosData';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SliderServicios from './Sliderservicios';

import pc from '../../assets/img/pc.jpg';
import secu from '../../assets/img/secu.jpg';
import redess from '../../assets/img/redess.jpg';
import SliderRed from '../../paginas/paginaservicios/SliderRed';

const PaginaServicios = () => {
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
    <div data-aos="fade-up" className="serviciosProfesionales" style={{ padding: '2rem' }}>
      {/* Sección 1 */}
      <div className="servP">
        

        <div className='sliderContainer'>
<SliderServicios />
        </div>
        <h1> <span style={{color: '#58037aff', fontSize:'2.7rem'}}>Soluciones </span> tecnológicas integrales 
           </h1>
           
        <p className='serviciosprofesionales_parr'>
        <span style={{color: '#58037aff', fontSize:'2rem'}}>En </span>  nuestro equipo, combinamos creatividad, experiencia técnica y visión de negocio para ofrecer 
         servicios que impulsan la transformación digital de organizaciones en todos los sectores. Desde
          el desarrollo web y el marketing digital, hasta la ciberseguridad y las redes empresariales, 
          trabajamos para que tu infraestructura tecnológica sea segura, eficiente y escalable.</p>
      </div>

      {/* Sección Desarrollo Web */}
      <div className="servP1" data-aos="fade-right">
        <img className="img1" src={dweb} alt="Servicios" />
        <div className="servcont">
          <h2>Desarrolla tu <ReactTyped
              strings={["web","marca", "identidad"]}
              typeSpeed={75}
              backSpeed={150}
               backDelay={1000} 
              loop
              smartBackspace={true}
            /></h2>
          <p>
            Impulsa tu presencia en el mundo digital con soluciones que combinan 
            creatividad y tecnología. Diseñamos tu identidad visual, desarrollamos
             sitios web funcionales y atractivos, y construimos una marca sólida 
             que conecte con tu público. Nuestro equipo transforma tus ideas en
              experiencias que generan valor y diferencian tu negocio en el mercado.
              
          </p>

          <p>Desde la primera idea hasta el lanzamiento final, te acompañamos en
             cada etapa del proceso. Analizamos tus necesidades, proponemos 
             soluciones creativas y aplicamos las herramientas más innovadoras 
             para garantizar resultados medibles. Nuestra misión es que cada
              proyecto no solo cumpla con tus expectativas, sino que las supere, 
              convirtiéndose en un motor real de crecimiento para tu negocio.</p>
        </div>
      </div>

      <img src={pc } className='pcimg' /> 

      <ListaServicios className="Listaitem1" servicios={Servicios} />
      <ListaServicios className="Listaitem2" servicios={Servicios1} />
      <ListaServicios className="Listaitem3" servicios={Servicios2} />
<p className='servip1' data-aos="fade-down"  style={{ color:'#080808ff', fontSize: '30px',
   lineHeight:'3rem',
    marginTop:'5rem',
    width:'70rem',
    marginLeft:'3rem',
    paddingLeft:'3rem',
    textAlign:'center'
    }}>
 <span style={{color: '#58037aff'}}>¡Impulsamos</span> tu presencia digital con sitios web modernos, escalables y diseñados para generar impacto!
</p>
<SliderDesarrollo />
      {/* Sección Ciberseguridad */}
      <div className="servP2" data-aos="fade-down" data-aos-anchor-placement="top-bottom">
        <img className="img2" src={Ciber} alt="Servicios" />
        <div className="servcont2">
          <h2>Ciberseguridad<ReactTyped
              strings={["Profesionales","Innovadores", "Que Impulsan tu Negocio"]}
              typeSpeed={75}
              backSpeed={150}
               backDelay={1000} 
              loop
              smartBackspace={true}
            /></h2>
          <p>
            Nuestro equipo cuenta con amplia experiencia en el sector, brindando
            atención personalizada y resultados de calidad. [...]
          </p>
        </div>
      </div>

     <img src={secu } className='secuimg' /> 

      <ListaServiciosCiber className="Listaitem4" servicios={ServiciosCiber} />
      <ListaServiciosCiber className="Listaitem5" servicios={ServiciosCiber1} />
      <ListaServiciosCiber className="Listaitem6" servicios={ServiciosCiber2} />

      <p className='servip1' data-aos="fade-down" style={{ color:'#080808ff', fontSize: '30px',
   lineHeight:'3rem',
    marginTop:'5rem',
    width:'70rem',
    marginLeft:'3rem',
    paddingLeft:'3rem',
    textAlign:'center'
    }}>
<span style={{color: '#ff6600'}}>¡Protegemos</span> tu negocio con soluciones de ciberseguridad que garantizan confianza, prevención y resiliencia digital!
</p>
<SliderCiber/>

      {/* Sección Redes */}
      <div className="servP3" data-aos="fade-up">
        <img className="img3" src={Conect} alt="Servicios" />
        <div className="servcont3">
          <h2>Redes y Conectividad<ReactTyped
              strings={["Profesionales","Innovadores", "Que Impulsan tu Negocio"]}
              typeSpeed={75}
              backSpeed={150}
               backDelay={1000} 
              loop
              smartBackspace={true}
            /></h2>
          <p>
            Nuestro equipo cuenta con amplia experiencia en el sector, brindando
            atención personalizada y resultados de calidad. [...]
          </p>
        </div>
      </div>

      <img src={redess } className='redessimg' /> 

      <ListaServiciosRed className="Listaitem7" servicios={ServiciosRed} />
      <ListaServiciosRed className="Listaitem8" servicios={ServiciosRed1} />
      <ListaServiciosRed className="Listaitem9" servicios={ServiciosRed2} />

      
      <p className='servip1' data-aos="fade-up"  style={{ color:'#080808ff', fontSize: '30px',
   lineHeight:'3rem',
    marginTop:'5rem',
    width:'70rem',
    marginLeft:'3rem',
    paddingLeft:'3rem',
    textAlign:'center'
    }}>
<span style={{color: 'blue'}}>¡Fortalecemos</span> tus comunicaciones con soluciones de conectividad ágil, segura y adaptada a las necesidades de tu empresa!

</p>
<SliderRed/>
    </div>
  );
};

export default PaginaServicios;





  