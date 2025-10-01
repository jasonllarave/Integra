import React from "react";
import '../../../styles/PaginasInicio.css';
import  crecimiento from '../../../assets/icons/crecimiento.gif';
import http from '../../../assets/icons/http.gif';
import rendimiento from '../../../assets/icons/rendimiento.gif';

const Beneficios = () => {
  const beneficios = [
    { 
      titulo: "Escalabilidad", 
      descripcion: "Sistemas que crecen con tu negocio",
      icono: crecimiento,
      tipo: 'imagen'
    },
    { 
      titulo: "Seguridad", 
      descripcion: "Protección de datos con estándares internacionales",
      icono: http,
      tipo: 'imagen'
    },
    { 
      titulo: "Rendimiento", 
      descripcion: "Carga rápida y experiencia de usuario óptima",
      icono: rendimiento,
      tipo: 'imagen'
    }
  ];

  return (
    <section className="beneficios-seccion">
      <h3>Beneficios de Nuestros Servicios</h3>
      <div className="beneficios-grid">
        {beneficios.map((beneficio, index) => (
          <div key={index} className="beneficio-card">
            <div className="beneficio-icono">
              {beneficio.tipo === 'imagen' ? (
                <img 
                  src={beneficio.icono} 
                  alt={beneficio.titulo} 
                  className="servicio-icono-img"
                />
              ) : (
                <span className="servicio-icono-emoji">{beneficio.icono}</span>
              )}
            </div>     
        
            <h4>{beneficio.titulo}</h4>
            <p>{beneficio.descripcion}</p>
          </div>
        ))}
      </div>
    </section>
  );
};


export default Beneficios;