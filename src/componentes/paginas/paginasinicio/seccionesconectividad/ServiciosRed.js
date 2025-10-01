import React from 'react';
import '../../../styles/PaginasInicio.css';
import diseñored from '../../../assets/icons/diseñored.gif';
import ssl from '../../../assets/icons/ssl.gif';
import wifimun from '../../../assets/icons/wifimun.gif';
import monitor from '../../../assets/icons/monitor.gif';

function ServiciosRed() {
  const servicios = [
    {
      titulo: "Diseño de Redes",
      descripcion: "Arquitecturas personalizadas para optimizar tu infraestructura",
      icono: diseñored,
      tipo: 'imagen' // Indicamos que es una imagen
    },
    {
      titulo: "Seguridad de Red",
      descripcion: "Protección avanzada contra amenazas cibernéticas",
      icono:  ssl,
      tipo: 'imagen' // Indicamos que es un emoji
    },
    {
      titulo: "Redes Inalámbricas",
      descripcion: "Soluciones Wi-Fi empresariales de alto rendimiento",
      icono: wifimun,
      tipo: 'imagen'
    },
    {
      titulo: "Monitoreo 24/7",
      descripcion: "Supervisión continua para garantizar la disponibilidad",
      icono: monitor,
      tipo: 'imagen'
    }
  ];

  return (
    <div className="servicios-red-section">
      <h3>Nuestros Servicios Especializados</h3>
      <div className="servicios-grid">
        {servicios.map((servicio, index) => (
          <div key={index} className="servicio-card">
            <div className="servicio-icono">
              {servicio.tipo === 'imagen' ? (
                <img 
                  src={servicio.icono} 
                  alt={servicio.titulo} 
                  className="servicio-icono-img"
                />
              ) : (
                <span className="servicio-icono-emoji">{servicio.icono}</span>
              )}
            </div>
            <h4>{servicio.titulo}</h4>
            <p>{servicio.descripcion}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ServiciosRed;