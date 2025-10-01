import React, { useEffect, useState } from "react";
import conectinclud from '../../assets/animaciones/conectinclud.mp4';
import '../../styles/Sostenibilidad.css';
import { ReactTyped } from "react-typed";
import inclusi from '../../assets/img/inclusi.jpg';
import wifi from '../../assets/icons/wifi.png';
import wifi2 from '../../assets/icons/wifi2.gif';
import FooterDetalles from '../../Cards/detallescards/FooterDetalles';


function DetalleConectividadInclusiva() {
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    // Optimización: Precargar video
    const video = document.createElement('video');
    video.src = conectinclud;
    video.onloadeddata = () => setVideoLoaded(true);
  }, []);

  return (
    <div className="containerCoInclud">
      <div className="conttit1">
        
        {/* Video de fondo con mejoras */}
        <video 
          loop 
          autoPlay 
          muted 
          id='bg-video2'
          playsInline
          preload="metadata"
          poster={inclusi} // Imagen de carga
          className={videoLoaded ? 'loaded' : 'loading'}
        >
          <source src={conectinclud} type='video/mp4' />
          Tu navegador no soporta videos HTML5.
        </video>
         
        {/* Contenido principal */}
        <div className="content-overlay">
          <h1 className="tit1">
            Internet <ReactTyped
              strings={["para todos"]}
              typeSpeed={75}
              backSpeed={150}
              backDelay={1000} 
              loop
              smartBackspace={true}
            />
          </h1>
         
          <div className="text-content">
            <p className="tit1-p">
              En nuestra organización creemos firmemente que el acceso a la información y a las herramientas digitales es un derecho y no un privilegio.
              A través de nuestro programa Conectividad Inclusiva, trabajamos para reducir la brecha digital que aún afecta a millones de personas,
              especialmente en zonas rurales y comunidades en situación de vulnerabilidad.
            </p>
            
            <p className="tit1-p1">
              Implementamos soluciones de infraestructura adaptada que van desde la instalación de redes inalámbricas de
              largo alcance hasta el despliegue de puntos de acceso comunitarios y centros tecnológicos.
            </p>
            
            <p className="tit1-p1">
              Nuestro equipo técnico ofrece asesoría personalizada y capacitación para garantizar que la tecnología no solo llegue,
              sino que también sea utilizada de forma productiva y sostenible.
            </p>
            
            <p className="tit2-p1">
              Gracias a nuestras alianzas estratégicas con proveedores de telecomunicaciones, organizaciones sociales y 
              entidades gubernamentales, hemos logrado ampliar la cobertura de internet y facilitar el acceso a servicios
              digitales esenciales como educación virtual, telemedicina, trámites en línea y oportunidades de emprendimiento 
              digital.
            </p>
            
            <p className="tit1-p2">
              Cada proyecto de conectividad que desarrollamos es pensado para respetar el entorno y adaptarse a las condiciones
              locales, promoviendo el uso de energías renovables y tecnologías eficientes que reduzcan el impacto ambiental.
            </p>
            
            <p className="tit1-p2">
              Nuestra visión es clara: una sociedad más inclusiva, donde la tecnología sea un puente hacia la igualdad de 
              oportunidades, impulsando el desarrollo social, económico y cultural de todas las comunidades, sin dejar a nadie
              atrás.
            </p>
          </div>

           <div className="contwifi">
            <img 
              src={wifi2} 
              className="wifi2" 
              alt="Animación de conectividad wifi" 
              loading="lazy"
            />
            <img 
              src={wifi} 
              className="wifi" 
              alt="Icono de señal wifi" 
              loading="lazy"
            />
          </div>

          <div className="conttexto-h2">
            <h2 className="texto-h2">¡Acceso Equitativo!</h2>
          </div>
          
       
          
          <img 
            src={inclusi} 
            className="imgagen" 
            alt="Comunidad usando tecnología" 
            loading="lazy"
          />

          
        </div>
        
         <FooterDetalles />
      </div>


     
    </div>
  );
}

export default DetalleConectividadInclusiva;

