// Tecnologias.jsx
import React from 'react';
import '../../../styles/PaginasInicio.css';
import react from '../../../assets/icons/react.gif';
import nodejs from '../../../assets/icons/Nodejs.gif';
import angular from '../../../assets/icons/Angular.gif';
import python from '../../../assets/icons/python.gif';
import mysql from '../../../assets/icons/mysql.gif';
import javascript from '../../../assets/icons/javascript.gif';

const tecnologias = [
  { nombre: 'Python', logo: python},
  { nombre: 'Node.js', logo: nodejs},
  { nombre: 'Angular', logo: angular },
  { nombre: 'React', logo: react,},
  { nombre: 'MySQL', logo: mysql },
  { nombre: 'JavaScript', logo: javascript }
];

function Tecnologias() {
  return (
    <section className="tecnologias">
      <h2>Tecnologías que Utilizamos</h2>
      <div className="tecnologias-grid">
        {tecnologias.map((tech, index) => (
          <div key={index} className="tecnologia-item">
            <img src={tech.logo} alt={tech.nombre} />
            <span>{tech.nombre}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Tecnologias;