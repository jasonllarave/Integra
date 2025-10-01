import react from 'react';
import  '../../../styles/PaginasInicio.css';


function MetricasResultados() {
  const metricas = [
    { valor: "99.9%", descripcion: "Tiempo de actividad garantizado" },
    { valor: "24/7", descripcion: "Monitoreo continuo" },
    { valor: "30%", descripcion: "Reducción de costos operativos" },
    { valor: "200+", descripcion: "Clientes satisfechos" }
  ];

  return (
    <div className="metricas-section">
      <h3>Resultados Comprobados</h3>
      <div className="metricas-grid">
        {metricas.map((metrica, index) => (
          <div key={index} className="metrica-card">
            <div className="metrica-valor">{metrica.valor}</div>
            <p>{metrica.descripcion}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MetricasResultados;