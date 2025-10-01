import react, {useState} from 'react';
import Footer from '../../secciones/Footer';
import Lottie  from 'lottie-react';
import conexion from '../../assets/animaciones/conexion.json';
import Formulario from '../../secciones/Formulario';
import btnconocenos from '../../assets/icons/btnconocenos.png';
import '../../styles/PaginasInicio.css';
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt, FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
 


function FooterpagInicio() {

const [mostrarFormulario, setMostrarFormulario] = useState(false);

  return (




    
    <div className='footer-paginas-inicio'>     




         <footer className='footer2'> 
            
<div className='littie3'>
    <Lottie animationData={conexion} loop={true} className="footer-lottie3" />
     </div>

   


<h2 className="titulo-Footer3">Contacto</h2>

<div className='tarjeta1contacto2'>
    <FaMapMarkerAlt className="footer-icon2" />
<h3 className='tart1cont2-h'>Ubicación</h3>


</div>

<div className='tarjeta2contacto2'>
    <FaEnvelope className="footer-icon2" />
<h3 className='tarj2cont2-h'>telefono</h3>


</div>

<div className='tarjeta3contacto2'>
     <FaPhoneAlt className="footer-icon2" />
<h3>Email</h3>


</div>

         </footer>      

    </div>
  );
}

export default FooterpagInicio;