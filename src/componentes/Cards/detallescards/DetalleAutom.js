import React, { useEffect, useState } from "react";
import autom from '../../assets/animaciones/autom.mp4';
import '../../styles/Sostenibilidad.css';
import FooterDetalles from '../../Cards/detallescards/FooterDetalles';
import { ReactTyped } from "react-typed";
import automa from '../../assets/img/automa.jpg';
import signoauto from '../../assets/icons/signoauto.png';
import signoautom from '../../assets/icons/signoautom.png';



function DetalleAutomatizacion(){

const [videoLoaded, setVideoLoaded] = useState(false);

useEffect(() => {
    // Optimización: Precargar video
    const video = document.createElement('video');
    video.src = autom;
    video.onloadeddata = () => setVideoLoaded(true);
  }, []);

return (

<div className="containerAutomati">
    
    <div className="conttit5">

      <video loop autoPlay muted id='bg-video6'
      playsInline preload="metadata" poster={automa }
       className={videoLoaded ? 'loaded' : 'loading'}
      >
     
      <source src= {autom } type='video/mp4' />
      Tu navegador no soporta videos HTML5.       
      </video>

      <div className="content-princ4"> 
      <h1 className="tit5"> Electrónica  <ReactTyped
                              strings={["sostenible"]}
                              typeSpeed={75}
                              backSpeed={150}
                               backDelay={1000} 
                              loop
                              smartBackspace={true}
                            />
                            </h1>
<div className="text-content5">
         <p className="tit5-p">Transformamos el desecho en oportunidad. Recolectamos equipos y dispositivos 
         corporativos en desuso para darles una segunda vida. A través de procesos de reacondicionamiento, 
         los adaptamos y los destinamos a personas de bajos recursos y organizaciones educativas como colegios y bibliotecas.

  <p className="tit5-p1"> 
Mediante procesos de reacondicionamiento técnico, revisamos, reparamos y adaptamos estos equipos para que puedan ser utilizados
 nuevamente con plenas garantías de funcionamiento. Esto no solo prolonga su ciclo de vida, sino que también optimiza los recursos
  tecnológicos disponibles.

 <p className="tit5-p2"> 
El resultado de este trabajo es la entrega de computadoras, tabletas, impresoras y otros dispositivos a personas de bajos recursos, instituciones educativas, bibliotecas comunitarias y organizaciones sin ánimo de lucro, promoviendo así el acceso a la tecnología y fomentando la igualdad de oportunidades.

De esta manera, el reciclaje tecnológico se convierte en una herramienta poderosa para cerrar la brecha digital, proteger el medio ambiente y construir un futuro más sostenible para todos.
 </p>
 </p>

 
 </p>                      
</div>


<div className="contsign3">
      <img src= {signoautom} className=" megaf5 "  />

 <img src={signoauto } className=" megaf3"  />


 </div>
    
 <div className="conttexto4-h2">
<h2 className="texto5-h2">
      
      
    
     ¡Futuro renovable!


    </h2>
    </div>

      
<img src={automa } className="imgagen4"/>

<div className='Foot3'> 
<FooterDetalles />
          </div>

 </div>   
 </div>
 <div>          
 </div>   
 </div>

);

}

export default  DetalleAutomatizacion;