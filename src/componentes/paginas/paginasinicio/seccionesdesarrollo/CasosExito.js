import React from "react";
import '../../../styles/PaginasInicio.css';


const CasosExito = () => {
  const casos = [
    {
      titulo: "E-commerce para Retail",
      descripcion: "Aumentamos ventas un 300% con nueva plataforma",
      resultado: "+300% ventas"
    },
    {
      titulo: "Portal Educativo",
      descripcion: "Sistema para 50,000 estudiantes con 99.9% uptime",
      resultado: "99.9% uptime"
    }
  ];

  return (
    <section className="casos-seccion">
      <h3>Casos de Éxito</h3>
      <div className="casos-grid">
        {casos.map((caso, index) => (
          <div key={index} className="caso-card">
            <h4>{caso.titulo}</h4>
            <p>{caso.descripcion}</p>
            <div className="resultado">{caso.resultado}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CasosExito;