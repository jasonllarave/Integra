import react from 'react';
import '../../styles/Sostenibilidad.css';

import sostenibilidad  from '../../assets/animaciones/sostenibilidad.mp4';

export default function BackgroundVideo(){

    return (
<div>
    <video loop autoPlay muted id='bg-video'>

 <source src= {sostenibilidad} type='video/mp4'   ></source>

  

    </video>
     <div className='texto-video'>
    <p> ¡Crecer sin dañar el entorno!</p>
    </div>  
</div>

    )

}