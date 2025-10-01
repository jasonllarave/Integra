import React, { Suspense } from "react";
import Lottie from "lottie-react";
import animacionDesarrollador from '../../assets/animaciones/Desarrollador.json';
import '../../styles/PaginasInicio.css';
import ProyectosDestacados from '../paginasinicio/seccionesdesarrollo/ProyectosDestacados';
import tecnologias from '../paginasinicio/seccionesdesarrollo/Tecnologias';
import FooterpagInicio from '../../paginas/paginasinicio/FooterpagInicio';
import ProcesoDesarrollo from '../../paginas/paginasinicio/seccionesdesarrollo/ProcesoDesarrollo';
import CasosExito from '../../paginas/paginasinicio/seccionesdesarrollo/CasosExito';
import Faq from '../../paginas/paginasinicio/seccionesdesarrollo/Faq';
import Beneficios from '../../paginas/paginasinicio/seccionesdesarrollo/Beneficios';
import BotonContacto from "./Botoncontacto";
import webini from '../../assets/img/webini.jpg';
import Tecnologias from "../paginasinicio/seccionesdesarrollo/Tecnologias";


// Componente optimizado para la animación
const OptimizedLottie = () => (
  <Suspense fallback={<div className="animacion-placeholder">Cargando animación...</div>}>
    <Lottie
      animationData={animacionDesarrollador}
      loop={true}
      className="animacion-lottie3desa"
      renderer="svg"
      aria-hidden="true"
    />
  </Suspense>
);

function DesarrolloWeb() {
  return (
    
    <div className="totalcontainer"> 
    <section  
      className="Desarrolloweb12"><img src={webini} className="webinimg"/>
      <div className="container">
        <header>
          <h2 id="desarrollo-web-title">Desarrollo Web</h2>
           <p className="desarrollo-subtitle">Diseño, velocidad y seguridad para destacar en internet</p>
        </header>
        
        <div className="content-wrapper">
          <div className="text-content">
            
            <p>
              En <strong>Integra S.A.S</strong> transformamos ideas en experiencias digitales únicas. 
  Creamos sitios web modernos, rápidos y seguros, adaptados a las necesidades de tu negocio. 
  Desde páginas informativas hasta plataformas web avanzadas, nuestro equipo combina 
  diseño atractivo y tecnología de vanguardia para ayudarte a destacar en internet.
             <p> creamos soluciones web a medida que impulsan tu negocio: </p> 
              
            </p>
            <ul className="features-list">
              <li>Sitios web corporativos responsivos</li>
              <li>Aplicaciones web de alto rendimiento</li>
              <li>E-commerce personalizados</li>
              <li>Sistemas de gestión empresarial</li>
            </ul>
            <p className="textp">
              Utilizamos las últimas tecnologías para garantizar seguridad, 
              escalabilidad y experiencia de usuario excepcional.
            </p>
          </div>
          
          <div className="animation-container">
            <OptimizedLottie />
          </div>
        </div>
        <ProcesoDesarrollo/>
        <ProyectosDestacados/>
        <Tecnologias/>
        <CasosExito/>
        <Faq/>
        <Beneficios/>

        <div className="cta-container">
          <BotonContacto />
        </div>
      </div>
      
      
    </section>
    </div>
  );
}

export default DesarrolloWeb;
