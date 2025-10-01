import React, { useEffect, useState } from "react";
import recicl from '../../assets/animaciones/recicl.mp4';
import '../../styles/Sostenibilidad.css';
import { ReactTyped } from "react-typed";
import recicla from '../../assets/img/recicla.jpg';
import signoreci from '../../assets/icons/signoreci.png';
import megafono from '../../assets/icons/megafono.png';
import FooterDetalles from '../../Cards/detallescards/FooterDetalles';



function DetalleReciclajeTecno(){

   const [videoLoaded, setVideoLoaded] = useState(false);

   useEffect(() => {
    // Optimización: Precargar video
    const video = document.createElement('video');
    video.src = recicl;
    video.onloadeddata = () => setVideoLoaded(true);
  }, []);



return (

<div className="containerRecicla">
    
    <div className="conttit2">


       <video loop autoPlay muted id='bg-video3' 
        playsInline preload="metadata" poster={recicla}
         className={videoLoaded ? 'loaded' : 'loading'}
        >
     
      <source src= {recicl} type='video/mp4'/>
     Tu navegador no soporta videos HTML5.      
         </video>

<div className="content-princ"> 
          <h1 className="tit2"> Electrónica  <ReactTyped
                strings={["sostenible"]}
                typeSpeed={75}
                backSpeed={150}
                 backDelay={1000} 
                loop
                smartBackspace={true}
              />
              </h1>

<div className="text-content2">
      <p className="tit2-p">Transformamos el desecho en oportunidad. Recolectamos equipos y dispositivos 
         corporativos en desuso para darles una segunda vida. A través de procesos de reacondicionamiento, 
         los adaptamos y los destinamos a personas de bajos recursos y organizaciones educativas como colegios y bibliotecas.

  <p className="tit2-p2"> 
Mediante procesos de reacondicionamiento técnico, revisamos, reparamos y adaptamos estos equipos para que puedan ser utilizados
 nuevamente con plenas garantías de funcionamiento. Esto no solo prolonga su ciclo de vida, sino que también optimiza los recursos
  tecnológicos disponibles.

 <p className="tit2-p3"> 
El resultado de este trabajo es la entrega de computadoras, tabletas, impresoras y otros dispositivos a personas de bajos recursos, instituciones educativas, bibliotecas comunitarias y organizaciones sin ánimo de lucro, promoviendo así el acceso a la tecnología y fomentando la igualdad de oportunidades.

De esta manera, el reciclaje tecnológico se convierte en una herramienta poderosa para cerrar la brecha digital, proteger el medio ambiente y construir un futuro más sostenible para todos.
 </p>
 </p> 
 </p> 
</div>
 
  <div className="contsign">
      <img src= {signoreci} className=" megaf2 "  />

 <img src={megafono } className=" megaf"  />
      


 </div>
<div className="conttexto1-h2">
<h2 className="texto1-h2">   
          
     ¡Futuro renovable!

    </h2>
    </div>
 <img src={recicla} className="imgagen1"/>
    <div className='Foot'> 
          <FooterDetalles />
          </div>

   

     

    </div>


  

    
</div>
</div>
);

}

export default  DetalleReciclajeTecno;