import React, { useState } from 'react';
import '../styles/PaginaInicio.css';
import faq from '../assets/img/faq.png';
import Faqs from '../assets/img/Faqs.png';

const FaqInicio = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "¿Cómo funciona la creación de sitios web?",
      answer: "Nuestro equipo trabaja para crear sitios web personalizados. Solo necesitas responder algunas preguntas sobre tu negocio y crearemos un diseño profesional con contenido relevante."
    },
    {
      question: "¿Puedo actualizar mi sitio web después de crearlo?",
      answer: "Sí, puedes modificar el contenido, imágenes y secciones de tu sitio en cualquier momento de forma rápida y sencilla."
    },
    {
      question: "¿El sitio web será compatible con dispositivos móviles?",
      answer: "Sí, todos los sitios generados se diseñan con un enfoque responsivo, lo que asegura que se vean y funcionen correctamente en celulares, tablets y computadoras."
    },
    {
      question: "¿Qué tipos de sitios web puedo crear?",
      answer: "Puedes crear desde páginas corporativas y tiendas en línea hasta portafolios personales, blogs o páginas de aterrizaje. La plataforma se adapta a diferentes necesidades y sectores."
    },
    {
      question: "¿Ofrecen soporte técnico?",
      answer: "Sí, contamos con soporte técnico para ayudarte en cada paso. Puedes comunicarte con nuestro equipo a través de correo electrónico, chat en línea o llamadas, según como elijas."
    }
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faq-container">
      <img src={Faqs} alt="FAQs" className="faq-background" />
      <img src={faq} alt="FAQ" className="faq-image" />
      <h2 className="faq-title">Preguntas Frecuentes</h2>
      
      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div 
            key={index} 
            className={`faq-item ${activeIndex === index ? 'active' : ''}`}
          >
            <button
              className="faq-question"
              onClick={() => toggleFAQ(index)}
            >
              <span>{faq.question}</span>
              <svg 
                className="faq-icon"
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            <div className="faq-answer">
              <p className='ans-p' style={{ color: '#814019ff', textAlign:'justify'}}>{faq.answer}</p>
            </div>
           
          </div>
        ))} 
      </div>
    </div>
  );
};

export default FaqInicio;