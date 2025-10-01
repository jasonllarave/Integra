import react from 'react';
import '../styles/PaginaInicio.css';

import mundo  from '../assets/animaciones/mundo.mp4';

export default function BackgroundVideoinicio(){

    return (
<div>
    <video loop autoPlay muted id='bg-video1'>

 <source src= {mundo} type='video/mp4'   ></source>

  

    </video>
     
</div>

    )

}