import React from "react";
import '../../../styles/PaginasInicio.css';


const ProcesoDesarrollo = () => {
  const pasos = [
    { titulo: "Análisis", descripcion: "Entendemos tus necesidades y objetivos" },
    { titulo: "Diseño", descripcion: "Creamos prototipos y mockups interactivos" },
    { titulo: "Desarrollo", descripcion: "Codificamos con las mejores prácticas" },
    { titulo: "Testing", descripcion: "Aseguramos calidad y rendimiento" },
    { titulo: "Lanzamiento", descripcion: "Despliegue y soporte continuo" }
  ];

  return (
    <section className="proceso-seccion">
      <h3>Nuestro Proceso de Desarrollo</h3>
      <div className="proceso-timeline">
        {pasos.map((paso, index) => (
          <div key={index} className="paso-proceso">
            <div className="paso-numero">{index + 1}</div>
            <h4>{paso.titulo}</h4>
            <p>{paso.descripcion}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProcesoDesarrollo;