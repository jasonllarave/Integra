import React from 'react';
import { useParams } from 'react-router-dom';
import '../styles/Sostenibilidad.css';
import DetalleConect from '../Cards/detallescards/DetalleConect';
import DetalleRecicl from '../Cards/detallescards/DetalleRecicl';
import DetalleEficien from '../Cards/detallescards/DetalleEficien';
import DetalleDigit from '../Cards/detallescards/DetalleDigit';
import DetalleAutom from '../Cards/detallescards/DetalleAutom';
import NavSostenibilidad from '../navegacion/NavSotenibilidad';

const componentMap = {
  'Conectividad Inclusiva': {
    titulo: 'Conectividad Inclusiva',
    componente: <DetalleConect />
  },
  'Reciclaje Tecnologico': {
    titulo: 'Reciclaje Tecnologico', 
    componente: <DetalleRecicl />
  },
  'Eficiencia Energética Digital': {
    titulo: 'Eficiencia Energética Digital',
    componente: <DetalleEficien />
  },
  'Digitalización Responsable': {
    titulo: 'Digitalización Responsable',
    componente: <DetalleDigit />
  },
  'Automatización Sustentable': {
    titulo: 'Automatización Sustentable',
    componente: <DetalleAutom />
  }
};

function DetalleSostenibilidad() {
  const { id } = useParams();
  const item = componentMap[id];

  if (!item) {
    return (
      <div className='NavSostenib'>
        <NavSostenibilidad />
        <div className='containerDetalleSost' style={{ padding: '20px' }}>
          <h2>Elemento no encontrado</h2>
        </div>
      </div>
    );
  }

  return (
    <div className='NavSostenib'>
      <NavSostenibilidad />
      <div className='containerDetalleSost' style={{ padding: '20px' }}>
        <h1 className='containertitu'>{item.titulo}</h1>
        {item.componente}
      </div>
    </div>
  );
}

export default DetalleSostenibilidad;