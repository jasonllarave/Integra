import react from 'react';
import  '../../../styles/PaginasInicio.css';
import cisco from '../../../assets/img/cisco.png';
import hikcentral from '../../../assets/img/hikcentral.png';
import forti from '../../../assets/img/forti.png';
import winbox from '../../../assets/img/winbox.png';


function EquiposTecnologia() {
  const equipos = [
    {
      nombre: "Cisco",
      categoria: "Routers y Switches",
      logo: cisco
    },
    {
      nombre: "HikCentral",
      categoria: "Conectividad y Monitoreo",
      logo: hikcentral
    },
    {
      nombre: "Fortinet",
      categoria: "Seguridad de Red",
      logo: forti 
    },
    {
      nombre: "WinBox",
      categoria: "Automatización y respaldo",
      logo: winbox 
    }
  ];

  return (
    <div className="equipos-tecnologia-section">
      <h3>Equipos y Tecnología de Vanguardia</h3>
      <p>Trabajamos con los mejores fabricantes del mercado</p>
      <div className="equipos-grid">
        {equipos.map((equipo, index) => (
          <div key={index} className="equipo-card">
            <img src={equipo.logo} alt={equipo.nombre} />
            <h4>{equipo.nombre}</h4>
            <p>{equipo.categoria}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EquiposTecnologia;