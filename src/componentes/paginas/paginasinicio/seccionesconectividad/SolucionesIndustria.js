import react from 'react';
import  '../../../styles/PaginasInicio.css';
import salud from '../../../assets/img/salud.jpg';
import educa from '../../../assets/img/educa.jpg';
import finanza from '../../../assets/img/finanza.jpg';
import industial from '../../../assets/img/industrial.jpg';



function SolucionesIndustria() {
  const industrias = [
    {
      nombre: "Salud",
      descripcion: "Redes seguras para hospitales y clínicas",
      imagen: salud
    },
    {
      nombre: "Educación",
      descripcion: "Conectividad para instituciones educativas",
      imagen: educa
    },
    {
      nombre: "Finanzas",
      descripcion: "Infraestructura para sector bancario",
      imagen: finanza
    },
    {
      nombre: "Manufactura",
      descripcion: "Redes industriales y IoT",
      imagen: industial
    }
  ];

  return (
    <div className="soluciones-industria-section">
      <h3>Soluciones Adaptadas a tu Industria</h3>
      <div className="industrias-grid">
        {industrias.map((industria, index) => (
          <div key={index} className="industria-card">
            <img src={industria.imagen} alt={industria.nombre} />
            <h4>{industria.nombre}</h4>
            <p>{industria.descripcion}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SolucionesIndustria;