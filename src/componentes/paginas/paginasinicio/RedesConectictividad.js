import React, { Suspense } from "react";
import Lottie from "lottie-react";
import animacionredconectividad from '../../assets/animaciones/redconectividad.json';

import BotonContacto from "./Botoncontacto";
import webini from '../../assets/img/webini.jpg';
import ServiciosRed from '../../paginas/paginasinicio/seccionesconectividad/ServiciosRed';
import SolucionesIndustria from '../paginasinicio/seccionesconectividad/SolucionesIndustria';
import EquiposTecnologia from '../paginasinicio/seccionesconectividad/EquiposTecnologia';
import MetricasResultados from '../paginasinicio/seccionesconectividad/MetricasResultados';

const OptimizedLottieRedes = () => (
  <Suspense fallback={<div className="animacion-placeholder">Cargando animación...</div>}>
    <Lottie
      animationData={animacionredconectividad}
      loop={true}
      className="animacion-lottie-redes"
      renderer="svg"
      aria-hidden="true"
    />
  </Suspense>
);

function RedesConectividad() { // Corregido el nombre del componente
  return (
    <div className="totalcontainer"> 
      <section className="redes-conectividad-section">
        <img src={webini} className="redes-bg-img" alt="Redes y conectividad" />
        
        <div className="container">
          <header>
            <h2 id="redes-conectividad-title">Redes y Conectividad</h2>
            <p className="redes-subtitle">Infraestructura robusta para una comunicación sin límites</p>
          </header>
          
          <div className="content-wrapper">
            <div className="text-content">
              <p>
                En <strong>Integra S.A.S</strong> diseñamos e implementamos soluciones de redes 
                que garantizan conectividad confiable, segura y de alto rendimiento. Optimizamos 
                tu infraestructura de comunicaciones para soportar las operaciones críticas de tu negocio.
              </p>
              <p>Nuestras soluciones incluyen:</p>
              
              <ul className="features-list">
                <li>Diseño de redes LAN/WAN empresariales</li>
                <li>Soluciones de red inalámbrica (Wi-Fi)</li>
                <li>Implementación de redes SD-WAN</li>
                <li>Seguridad de red y firewalls avanzados</li>
                <li>Monitoreo y gestión de red 24/7</li>
              </ul>
              <p className="textp">
                Utilizamos tecnología de vanguardia para crear redes escalables que se adaptan 
                al crecimiento de tu organización.
              </p>
            </div>
            
            <div className="animation-container">
              <OptimizedLottieRedes />
            </div>
          </div>
          <MetricasResultados/>
        <ServiciosRed/>
        <SolucionesIndustria/>
        <EquiposTecnologia/>
        
          
          <div className="cta-container">
            <BotonContacto />
            
          </div>
        </div>
      </section>
     
    </div>
  );
}

export default RedesConectividad; // Corregido el nombre del componente