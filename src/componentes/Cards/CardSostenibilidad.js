import React, {useEffect} from 'react';
import '../styles/Sostenibilidad.css'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import Box from '@mui/material/Box';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';//import aos para animaciones de scroll
import conecta from '../assets/img/conecta.jpg';
import reciclaje from '../assets/img/reciclaje.png';
import eficiencia from '../assets/img/eficiencia.jpg';
import migracion from '../assets/img/migracion.jpg';
import automatizacion from '../assets/img/automatizacion.png';


const tarjetas = [
  {
    id: 'Conectividad Inclusiva',
    titulo: 'Conectividad Inclusiva',
    descripcion: 'Tecnología que une comunidades. Desplegamos soluciones de redes y conectividad en zonas rurales y comunidades vulnerables, con el objetivo de cerrar la brecha digital. A través de infraestructura adaptada, asesoría técnica y alianzas estratégicas, facilitamos el acceso a internet y servicios digitales esenciales.',
    imagen: conecta
  },
  {
    id: 'Reciclaje Tecnologico',
    titulo: 'Reciclaje Tecnologico',
    descripcion: 'Transformamos el desecho en oportunidad. Recolectamos equipos y dispositivos corporativos en desuso para darles una segunda vida. A través de procesos de reacondicionamiento, los adaptamos y los destinamos a personas de bajos recursos y organizaciones educativas como colegios y bibliotecas.',
    imagen: reciclaje 
  },
  {
    id: 'Eficiencia Energética Digital',
    titulo: 'Eficiencia Energética Digital',
    descripcion: 'Consume menos, rinde más. Optimizamos la infraestructura digital dirigido a clientes con soluciones que reducen el consumo energético. Implementamos servidores eficientes, diseño web sostenible, y configuraciones de red asi minimizando, mejorando y disminuyendo la huella de carbono digital.',
    imagen: eficiencia
  },
  {
    id: 'Digitalización Responsable',
    titulo: 'Digitalización Responsable',
    descripcion: 'Menos papel, más eficiencia. Impulsamos la migración de procesos tradicionales a plataformas web y sistemas automatizados, reduciendo significativamente el uso de papel en entornos corporativos. Desde formularios digitales hasta gestión documental en la nube, nuestras soluciones permiten a las empresas operar de forma más ágil, segura y ecológica..',
    imagen: migracion
  },
  {
    id: 'Automatización Sustentable',
    titulo: 'Automatización Sustentable',
    descripcion: 'Procesos inteligentes, impacto consciente. Implementamos sistemas automatizados que optimizan operaciones empresariales, reduciendo el uso de recursos físicos como papel, energía y tiempo humano. Desde flujos de trabajo digitales hasta integraciones con plataformas web, nuestras soluciones permiten una gestión más eficiente y ecológica.',
    imagen: automatizacion
  }
];

export default function CardSostenibilidad() {

    useEffect(() => {
        AOS.init({
          duration: 1500,
          once: false,
          mirror: true,
          offset: 120
        });
    
        const handleScroll = () => {
          AOS.refresh();
        };
    
        window.addEventListener('scroll', handleScroll);
    
        // Limpiar el evento al desmontar
        return () => {
          window.removeEventListener('scroll', handleScroll);
        };
      }, []);



  return (

    <div className='cardsost' data-aos="fade-right"> 
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'center'}}>

<div className='Titulosos'>

  
  {/*<h2 className='textsos'> Sostenibilidad</h2>*/}
  <p className='textsos1'> <span style={{color: '#0a4d8c', fontSize:'2rem'}}>La sostenibilidad </span>  se rige bajo el principio de asegurar las necesidades del presente sin
     comprometer las necesidades de las generaciones futuras, siempre sin renunciar a la protección del medioambiente, 
     el crecimiento económico y el desarrollo social. El cambio climático obliga a los consumidores al replanteamiento
      de los hábitos de vida y urge a empresas e instituciones a cambiar su propósito hacía una economía circular e
       inclusiva que tenga en cuenta lo social, lo económico y lo ambiental.</p>


</div>


      {tarjetas.map((tarjeta, index) => (
        <div className = 'seccioncards' > 
        <Card key={index}  data-aos="fade-right"> 
          <CardActionArea>
            <CardMedia className='imagen-tarjetas'
              component="img"
              height="140"
              image={tarjeta.imagen}
              alt={tarjeta.titulo}
            />
            <CardContent className='centro-tarjetas'>
              <Typography  gutterBottom variant="h6" component="div">
                {tarjeta.titulo}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {tarjeta.descripcion}
              </Typography>
            </CardContent>
          </CardActionArea>
          <CardActions className='boton-tarjeta'>
            <Button style={{color: 'blue', marginLeft:'95px',
             textShadow:'0 1px 3px  #101fa5b9'
            }}
              size="small"
              component={Link}
              to={`/sostenibilidad/${tarjeta.id}`}
            >
              Conoce más
            </Button>
          </CardActions>
        </Card></div>
      ))}
    </Box>
    </div>
  );
}


