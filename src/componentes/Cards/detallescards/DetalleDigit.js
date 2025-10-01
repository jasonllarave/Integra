import React, { useEffect, useState } from "react";
import digit from '../../assets/animaciones/digit.mp4';
import '../../styles/Sostenibilidad.css';

import { ReactTyped } from "react-typed";
import digita from '../../assets/img/digita.jpeg'; 
import signodigi from '../../assets/icons/signodig.png';
import digconfig from '../../assets/icons/digconfig.png';
import FooterDetalles from '../../Cards/detallescards/FooterDetalles';


function DetalleDigitalizacionRespons(){
const [videoLoaded, setVideoLoaded] = useState(false);

useEffect(() => {
    // Optimización: Precargar video
    const video = document.createElement('video');
    video.src = digit;
    video.onloadeddata = () => setVideoLoaded(true);
  }, []);


return (

<div className="containerDigitaliza">
    
    <div className="conttit4">

 <video loop autoPlay muted id='bg-video5'
    playsInline preload="metadata" poster={digit}
    className={videoLoaded ? 'loaded' : 'loading'} 
 >
     
      <source src= {digit} type='video/mp4' />
      Tu navegador no soporta videos HTML5.        
            </video>

         <div className="content-princ3"> 
          <h1 className="tit4"> Electrónica  <ReactTyped
                         strings={["sostenible"]}
                         typeSpeed={75}
                         backSpeed={150}
                          backDelay={1000} 
                         loop
                         smartBackspace={true}
                       />
                       </h1>
      <div className="text-content4">
      <p className="tit4-p">Transformamos el desecho en oportunidad. Recolectamos equipos y dispositivos 
         corporativos en desuso para darles una segunda vida. A través de procesos de reacondicionamiento, 
         los adaptamos y los destinamos a personas de bajos recursos y organizaciones educativas como colegios y bibliotecas.

  <p className="tit4-p1"> 
Mediante procesos de reacondicionamiento técnico, revisamos, reparamos y adaptamos estos equipos para que puedan ser utilizados
 nuevamente con plenas garantías de funcionamiento. Esto no solo prolonga su ciclo de vida, sino que también optimiza los recursos
  tecnológicos disponibles.

 <p className="tit4-p2"> 
El resultado de este trabajo es la entrega de computadoras, tabletas, impresoras y otros dispositivos a personas de bajos recursos, instituciones educativas, bibliotecas comunitarias y organizaciones sin ánimo de lucro, promoviendo así el acceso a la tecnología y fomentando la igualdad de oportunidades.

De esta manera, el reciclaje tecnológico se convierte en una herramienta poderosa para cerrar la brecha digital, proteger el medio ambiente y construir un futuro más sostenible para todos.
 </p>
 </p>

 
 </p> 
  </div>

 <div className="contsign2">
      <img src= {signodigi} className=" megaf4 "  />

 <img src={digconfig } className=" megaff3"  />
      


  </div>

 <div className="conttextoo4-h2">
<h2 className="texto4-h2">
      
      
    
     ¡Futuro renovable!


    </h2>
    </div>
    <img src={digita } className="imgagen3"/>
     <div className='Foot2'> 
       <FooterDetalles />
       </div>
        
            
    </div>
    
    </div>

    <div>    

    </div>

    </div>
);

}

export default  DetalleDigitalizacionRespons;