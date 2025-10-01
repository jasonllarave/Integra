// src/data/serviciosdata.js
import '../../styles/PaginaServicios.css';
import desarrollador from '../../assets/icons/desarrollador.gif';
import diseño from '../../assets/icons/diseño.gif';
import marketing from '../../assets/icons/marketing.gif';
import seo from '../../assets/icons/seo.gif';
import marketingemail from '../../assets/icons/marketingemail.gif';
import publicidad from '../../assets/icons/publicidad.gif';
import seguridadinfor from '../../assets/icons/seguridadinfor.gif';
import vpn from '../../assets/icons/vpn.gif';
import monitoreo from '../../assets/icons/monitoreo.gif';
import recuperacion from '../../assets/icons/recuperacion.gif';
import capacitacion from '../../assets/icons/capacitacion.gif';
import pruebas from '../../assets/icons/pruebas.gif';
import red from '../../assets/icons/red.gif';
import inalambricas from '../../assets/icons/inalambricas.gif';
import mantenimiento from '../../assets/icons/mantenimiento.gif';
import servidor from '../../assets/icons/servidor.gif';
import camara from '../../assets/icons/camara.gif';
import consultor from '../../assets/icons/consultor.gif';




export const Servicios = [
  { 
    titulo: 'Desarrollo Weeeb',
    icono: desarrollador , 
    resumen: 'Sitios web modernos y escalables.',
    texto: '- Diseñamos y desarrollamos sitios web modernos',
    texto2: '- Implementamos tecnologías actuales para garantizar velocidad, seguridad y escalabilidad.',
    texto3: '- Creamos plataformas que transmiten la esencia de tu marca y mejoran la experiencia del usuario.'
  },
  {
   titulo: 'Diseño Gráfico',
    icono: diseño,
    resumen: ' Diseños creativos y estrategias visuales.',
    texto: '- Creamos identidades visuales únicas que refuercen la presencia de tu marca.',
    texto2: '- Diseños para redes sociales, material corporativo y contenido publicitario.',
    texto3:  '- Combinamos creatividad y estrategia para comunicar mensajes claros y atractivos.'
  }
];  

export const Servicios1 = [
  {
    titulo: 'Marketing Digital',
    icono: marketing,
    resumen: 'Estrategias 360° para crecer en digital.',
    texto: '- Desarrollamos campañas que aumentan tu visibilidad y mejoran tu conexión con el público objetivo.',
    texto2: '- Estrategias personalizadas en redes sociales, email y buscadores.',
    texto3: '- Monitoreo constante y optimización para maximizar resultados.'
  },
  {
    titulo: 'SEO y SEM',
    icono: seo,
    resumen: 'Más visibilidad en Google: orgánico y pago.',
    texto: '- Posicionamos tu negocio en los primeros resultados de búsqueda de Google.',
    texto2: '- Estrategias orgánicas y campañas pagadas para atraer clientes potenciales.',
    texto3: '- Análisis detallado para medir el impacto y ajustar acciones.'
  }
];

export const Servicios2 = [
  {
    titulo: 'Email Marketing App moviles',
    icono: marketingemail,
    resumen: 'Campañas y apps que convierten y fidelizan.',
    texto: '- Creamos campañas de correo que fortalecen la relación con tus clientes.',
    texto2: '- Segmentamos y personalizamos mensajes para aumentar la conversión.',
    texto3: '- Analizamos métricas para optimizar cada envío.'
  },
  {
    titulo: 'Publicidad Online',
    icono: publicidad,
    resumen: 'Anuncios efectivos con ROI medible.',
    texto: '- Diseñamos anuncios efectivos en Google Ads y redes sociales.',
    texto2: '- Optimizamos la segmentación para llegar al público correcto.',
   texto3: '- Maximizamos el retorno de inversión en cada campaña.'
  }
];

// Secciones de ciberseguridad
export const ServiciosCiber = [
  {
    titulo: 'Auditoría de Seguridad',
    icono: seguridadinfor,
    resumen: 'Detectamos brechas y definimos un plan claro.',
    texto: '- Analizamos tus sistemas para detectar vulnerabilidades y riesgos.',
    texto2: '- Generamos reportes claros con recomendaciones prácticas.',
    texto3: '- Te ayudamos a prevenir ataques internos y externos.'
  },
  {
    titulo: 'Firewall y VPN',
    icono: vpn,
    resumen: 'Acceso remoto seguro y protección perimetral.',
    texto: '- Protegemos tu red frente a accesos no autorizados.',
    texto2: '- Configuramos firewalls y VPN con estándares de alta seguridad.',
    texto3: '- Garantizamos acceso remoto seguro desde cualquier ubicación.'
  }
];

export const ServiciosCiber1 = [
  {
    titulo: 'Monitoreo 24/7',
    icono: monitoreo,
    resumen: 'Vigilancia continua y respuesta inmediata.',
    texto: '- Supervisamos tu infraestructura tecnológica de manera continua.',
    texto2: '- Enviamos alertas inmediatas ante cualquier amenaza detectada.',
    texto3: '- Tomamos acciones rápidas para minimizar riesgos.'
  },
  {
    titulo: 'Respaldo y Recuperación',
    icono: recuperacion,
    resumen: '- Backups automáticos y restauración ágil.',
    texto: '- Implementamos sistemas de copias de seguridad automáticas.',
    texto2: '- Garantizamos la recuperación rápida de información crítica.',
    texto3: '- Aseguramos la continuidad de tus operaciones.'
  }
];

export const ServiciosCiber2 = [
  {
    titulo: 'Concientización y Capacitación',
    icono: capacitacion,
    resumen: 'Entrenamos a tu equipo contra amenazas.',
    texto: '- Formamos a tu equipo en prácticas de seguridad digital.',
    texto2: '- Realizamos simulacros y entrenamientos contra ciberataques.',
    texto3: '- Reducimos la probabilidad de errores humanos.'
  },
  {
    titulo: 'Pruebas de Penetración',
    icono: pruebas,
    resumen: 'Probamos tu defensa antes que los atacantes.',
    texto: '- Ponemos a prueba la fortaleza de tus sistemas contra ataques.',
    texto2: '- Detectamos y corregimos fallas antes de que sean explotadas.',
    texto3: '- Aplicamos un enfoque proactivo a la seguridad.'
  }
];

// Secciones de redes
export const ServiciosRed = [
  {
    titulo: 'Instalación de Redes',
    icono: red,
    resumen: 'LAN/WAN a medida con cableado profesional.',
    texto: '- Diseñamos e instalamos redes LAN y WAN seguras y eficientes.',
    texto2: '- Utilizamos cableado estructurado con estándares profesionales.',
    texto3: '- Optimizamos la conectividad para un rendimiento estable.'
  },
  {
    titulo: 'Redes Inalámbricas',
    icono: inalambricas,
     resumen: 'Wi-Fi estable, rápido y seguro en todo el sitio.',
     texto: '- Ofrecemos cobertura Wi-Fi potente y estable en toda tu empresa.',
    texto2: '- Aplicamos configuraciones avanzadas de seguridad.',
    texto3: '- Adaptamos la red a las necesidades de tu entorno.'
  }
];

export const ServiciosRed1 = [
  {
    titulo: 'Mantenimiento de Redes',
    icono: mantenimiento,
    resumen: 'Soporte preventivo y correctivo integral.',
    texto: '- Proporcionamos soporte preventivo y correctivo.',
    texto2: '- Actualizamos hardware y software para mejorar el rendimiento.',
    texto3: '- Atendemos incidencias tanto de forma remota como presencial.'
  },
  {
    titulo: 'Servidores y Datacenter',
    icono: servidor,
    resumen: 'Infraestructura robusta con alta disponibilidad.',
    texto: '- Administramos servidores físicos y virtualizados.',
    texto2: '- Gestionamos almacenamiento, respaldo y alta disponibilidad.',
    texto3: '- Optimizamos el rendimiento y la seguridad del centro de datos.'
  }
];

export const ServiciosRed2 = [
  {
    titulo: 'Redes para Hogares Inteligentes',
    icono: camara,
    resumen: 'IoT seguro y fácil de controlar desde tu móvil.',
    texto: '- Conectamos y automatizamos dispositivos IoT en tu hogar.',
    texto2: '- Instalamos cámaras, sensores y sistemas de control remoto.',
    texto3: '- Garantizamos seguridad y facilidad de uso.'
  },
  {
    titulo: 'Consultoría en Infraestructura',
    icono: consultor,
    resumen: 'Diseño escalable y optimización de recursos.',
    texto: '- Analizamos tus necesidades para diseñar redes escalables.',
    texto2: '- Optimizamos el uso de recursos y la inversión.',
    texto3: '- Te acompañamos en la planificación e implementación.'
  }
];

