import React from "react";
import '../../../styles/PaginasInicio.css';


const FAQ = () => {
  const faqs = [
    {
      pregunta: "¿Cuánto tiempo toma un proyecto web?",
      respuesta: "Depende de la complejidad, desde 2 semanas para sitios simples hasta 6 meses para sistemas complejos."
    },
    {
      pregunta: "¿Ofrecen mantenimiento después del lanzamiento?",
      respuesta: "Sí, tenemos planes de mantenimiento mensual con soporte técnico y actualizaciones."
    }
  ];

  return (
    <section className="faq-seccion">
      <h3>Preguntas Frecuentes</h3>
      <div className="faq-lista">
        {faqs.map((faq, index) => (
          <details key={index} className="faq-item">
            <summary>{faq.pregunta}</summary>
            <p>{faq.respuesta}</p>
          </details>
        ))}
      </div>
    </section>
  );
};


export default FAQ;