import React from 'react';
import '../styles/InfoInicio.css'; 

function InfoInicio() {
  return (
    <div className="info-inicio">
      <h2 className="info-titulo">¿Qué nos hace diferentes?</h2>
      <div className='continfo-parrafo' >
        <p className="info-parrafo" style={{ color: '#1b263b', whiteSpace: 'pre-line', lineHeight: '1.6', textAlign:'center' }}>
          En <strong>Integra S.A.S</strong> combinamos experiencia, innovación y un enfoque
          centrado en el cliente. Ofrecemos soluciones a la medida en desarrollo web,
          ciberseguridad y redes, garantizando resultados confiables que impulsan
          el crecimiento y la seguridad de tu negocio.
        </p>
      </div>
    </div>
  );
}

export default InfoInicio;
