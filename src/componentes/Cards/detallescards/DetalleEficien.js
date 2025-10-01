import React, { useEffect, useState } from "react";
import eficienc from '../../assets/animaciones/eficienc.mp4';
import '../../styles/Sostenibilidad.css';
import FooterDetalles from '../../Cards/detallescards/FooterDetalles';
import { ReactTyped } from "react-typed";
import eficienciat from '../../assets/img/eficienciat.jpg';
import signoefic from '../../assets/icons/signoefic.png';
import eficiente from '../../assets/icons/eficiente.png';




function DetalleEficienciaTecno(){

  const [videoLoaded, setVideoLoaded] = useState(false);

   useEffect(() => {
    // Optimización: Precargar video
    const video = document.createElement('video');
    video.src = eficienc;
    video.onloadeddata = () => setVideoLoaded(true);
  }, []);

  
return (

<div className="containerEficien">
    
    <div className="conttit3">

      <video loop autoPlay muted id='bg-video4'
      playsInline preload="metadata" poster={eficienciat}
      className={videoLoaded ? 'loaded' : 'loading'}
      >
     
      <source src= {eficienc} type='video/mp4' />
       Tu navegador no soporta videos HTML5.            
         </video>

     <div className="contentt-princ2"> 
     <h1 className="tit3"> Electrónica  <ReactTyped
                     strings={["sostenible"]}
                     typeSpeed={75}
                     backSpeed={150}
                      backDelay={1000} 
                     loop
                     smartBackspace={true}
                   />
                   </h1>          
     <div className="text-content3"></div>
     <p className="tit3-p">Transformamos el desecho en oportunidad. Recolectamos equipos y dispositivos 
         corporativos en desuso para darles una segunda vida. A través de procesos de reacondicionamiento, 
         los adaptamos y los destinamos a personas de bajos recursos y organizaciones educativas como colegios y bibliotecas.

  <p className="tit3-p1"> 
Mediante procesos de reacondicionamiento técnico, revisamos, reparamos y adaptamos estos equipos para que puedan ser utilizados
 nuevamente con plenas garantías de funcionamiento. Esto no solo prolonga su ciclo de vida, sino que también optimiza los recursos
  tecnológicos disponibles.

 <p className="tit3-p2"> 
El resultado de este trabajo es la entrega de computadoras, tabletas, impresoras y otros dispositivos a personas de bajos recursos, instituciones educativas, bibliotecas comunitarias y organizaciones sin ánimo de lucro, promoviendo así el acceso a la tecnología y fomentando la igualdad de oportunidades.

De esta manera, el reciclaje tecnológico se convierte en una herramienta poderosa para cerrar la brecha digital, proteger el medio ambiente y construir un futuro más sostenible para todos.
 </p>
 </p>

 
 </p> 

 <div className="contsign1">
      <img src= {signoefic} className=" megaaf3 "  />

 <img src={eficiente } className=" megaaf1"  />
      


 </div>

 <div className="conttexto2-h2">
<h2 className="texto3-h2">
      
      
    
     ¡Futuro renovable!


    </h2>
    <img src={eficienciat} className="imgagen2"/> 
    <div className="Foot3">
  
          <FooterDetalles />
        
         </div>  
    
  
 

    
    </div>

    </div>
    <div>   
    </div>         
    </div>    
    </div>

);

}

export default  DetalleEficienciaTecno;