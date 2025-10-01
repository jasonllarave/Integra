// ProyectosDestacados.jsx
import React from 'react';
import '../../../styles/PaginasInicio.css';
import ropa from '../../../assets/img/ropa.jpg';
import sistema from '../../../assets/img/sistema.jpg';
import edu from '../../../assets/img/edu.jpg';

const proyectos = [
  {
    id: 1,
    titulo: 'E-commerce para Tienda Ropa',
    descripcion: 'Desarrollo de plataforma de ventas online con pasarela de pago integrada.',
    // Reemplazar con ruta real
    imagen: ropa,
  },
  {
    id: 2,
    titulo: 'Sistema de Gestión Hospitalaria',
    descripcion: 'Aplicación web para la gestión de pacientes y citas médicas.',
    imagen:  sistema, 
  },
  {
    id: 3,
    titulo: 'Portal Educativo',
    descripcion: 'Plataforma de e-learning con cursos interactivos y seguimiento de progreso.',
    imagen: edu,
  }
];

function ProyectosDestacados() {
  return (
    <section className="proyectos-destacados">
      <h2>Proyectos Destacados</h2>
      <div className="proyectos-grid">
        {proyectos.map(proyecto => (
          <div key={proyecto.id} className="proyecto-card">
            <img className='img' src={proyecto.imagen} alt={proyecto.titulo} />
            <h3>{proyecto.titulo}</h3>
            <p>{proyecto.descripcion}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProyectosDestacados;