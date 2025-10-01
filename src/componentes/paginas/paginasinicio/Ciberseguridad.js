import React from "react";
import Lottie from "lottie-react";
import animacioncibernauta from '../../assets/animaciones/cibernauta.json';
import '../../styles/PaginasInicio.css';
import webini from '../../assets/img/webini.jpg';
import BotonContacto from "./Botoncontacto";

function Ciberseguridad() {
  return (
<div className="totalcontainer"> <img src={webini} className="webinimg1"/>

    <div className="ciberseguridad-container" >
      {/* Header con título y subtítulo */}
      <div className="ciberseguridad-header">
        <h2 className="ciberseguridad-title">Ciberseguridad</h2>
        <p className="ciberseguridad-subtitle">Protegiendo tus activos digitales en un mundo interconectado</p>
      </div>

      {/* Contenido principal con dos columnas */}
      <div className="ciberseguridad-content">
        <div className="ciberseguridad-text">
          <p>
            En Integra S.A.S, ofrecemos soluciones integrales de ciberseguridad diseñadas para proteger 
            tu negocio contra amenazas digitales. Nuestro equipo de expertos implementa estrategias 
            avanzadas que salvaguardan tus datos, sistemas y reputación.
          </p>
          
          {/* Lista de servicios */}
          <div className="servicios-lista">
            <h3>Lo que Hacemos por tu Seguridad</h3>
            <ul>
              <li>Evaluación de vulnerabilidades y penetration testing</li>
              <li>Implementación de firewalls y sistemas de detección de intrusiones</li>
              <li>Protección contra malware y ransomware</li>
              <li>Seguridad en la nube y para entornos remotos</li>
              <li>Formación en conciencia de seguridad para tu equipo</li>
              <li>Monitoreo 24/7 y respuesta ante incidentes</li>
            </ul>
          </div>

          {/* Beneficios */}
          <div className="beneficios">
            <h3 className="titulobenef">Beneficios para tu empresa</h3>
            <div className="beneficios-grid">
              <div className="beneficio-item">
                <h4>Protección Integral</h4>
                <p>Defensa multicapa contra amenazas avanzadas</p>
              </div>
              <div className="beneficio-item">
                <h4>Cumplimiento Normativo</h4>
                <p>Aseguramos el cumplimiento de regulaciones de seguridad</p>
              </div>
              <div className="beneficio-item">
                <h4>Continuidad del Negocio</h4>
                <p>Minimizamos el riesgo de interrupciones por ataques</p>
              </div>
            </div>
          </div>

          {/* Estadísticas o métricas */}<div className="estasolo"> 
          <div className="estadisticas">
            <div className="estadistica-item">
              <span className="numero">99.9%</span>
              <span className="descripcion">Tasa de detección de amenazas</span>
            </div>
            <div className="estadistica-item">
              <span className="numero">24/7</span>
              <span className="descripcion">Monitoreo continuo</span>
            </div>
            <div className="estadistica-item">
              <span className="numero">&lt;5min</span>
              <span className="descripcion">Tiempo de respuesta promedio</span>
            </div>
          </div>         </div>

          {/* Llamada a la acción */}
          <div className="cta-containerll">
            <h3>¿Listo para fortalecer tu seguridad digital?</h3>
            <p>Contacta hoy mismo para una evaluación gratuita de tu infraestructura.</p>
            <BotonContacto />
          </div>
        </div>

        {/* Animación */}
        <div className="ciberseguridad-visual">
          <Lottie
            animationData={animacioncibernauta}
            loop={true}
            className="animacion-lottie3ciber"
          />
          
          {/* Testimonio o caso de éxito */}
          <div className="testimonio">
            <blockquote>
              "Gracias a Integra S.A.S, hemos fortalecido nuestra infraestructura y reducido los incidentes de seguridad en un 95%."
            </blockquote>
            <cite>- Patricia Vargas, Gerente de Tecnología de Empresas Globales</cite>
          </div>
        </div>
      </div>

      </div>
    </div>
  );
}

export default Ciberseguridad;