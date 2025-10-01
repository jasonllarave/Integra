// src/components/ListaServicios.js
import React from "react";
import "../../styles/PaginaServicios.css";

// Función para mostrar íconos (emoji o imagen)
const renderIcono = (icono) => {
  if (
    typeof icono === "string" &&
    (icono.includes(".png") ||
      icono.includes(".jpg") ||
      icono.includes(".gif") ||
      icono.startsWith("data"))
  ) {
    return <img src={icono} alt="icono" className="Icono" />;
  }

  return <span style={{ fontSize: "2rem", marginRight: "1rem" }}>{icono}</span>;
};

// Componente genérico para una lista de servicios con summary/details
const ListaServiciosBase = ({ titulo, servicios, className, textoClass }) => {
  // Función que hace scroll cuando se abre un <details>
  const handleToggle = (event) => {
    if (event.target.open) {
      // Esperar a que termine de expandirse
      setTimeout(() => {
        event.target.scrollIntoView({
          behavior: "smooth", // animado
          block: "start",     // alinea al inicio de la pantalla
        });
      }, 208);
    }
  };

  return (
    <div className={className} id="lista-Software">
      <h2 className="tituloGr">{titulo}</h2>
      <ul className="LisT">
        {servicios.map((servicio, idx) => (
          <li key={idx} className="ListaLi">
            <div className="ItemContenido">
              {renderIcono(servicio.icono)}

              <div className={textoClass}>
                <strong className="TituloServicio">{servicio.titulo}</strong>

                {/* Bloque de resumen + detalles */}
                <details onToggle={handleToggle}>
                  <summary className="TextoResumen">
                    {servicio.resumen}
                  </summary>

                  <p
                    className="TextoJustificado"
                    style={{
                      backgroundColor: "#ffecaeff",
                      borderRadius: "12px 12px 12px",
                      boxShadow: "2px 1px 2px",
                    }}
                  >
                    {servicio.texto}
                  </p>

                  {servicio.texto2 && (
                    <p
                      className="TextoJustificado"
                      style={{
                        backgroundColor: "#ffecaeff",
                        borderRadius: "12px 12px 12px",
                        boxShadow: "2px 1px 2px",
                      }}
                    >
                      {servicio.texto2}
                    </p>
                  )}

                  {servicio.texto3 && (
                    <p
                      className="TextoJustificado"
                      style={{
                        backgroundColor: "#ffecaeff",
                        borderRadius: "12px 12px 12px",
                        boxShadow: "2px 1px 2px",
                      }}
                    >
                      {servicio.texto3}
                    </p>
                  )}
                </details>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

// Reutilizamos el mismo componente para cada sección con estilos diferentes
const ListaServicios = ({ titulo, servicios, className }) => (
  <ListaServiciosBase
    titulo={titulo}
    servicios={servicios}
    className={className}
    textoClass="textoarea1"
  />
);

const ListaServiciosCiber = ({ titulo, servicios, className }) => (
  <ListaServiciosBase
    titulo={titulo}
    servicios={servicios}
    className={className}
    textoClass="textoarea2"
  />
);

const ListaServiciosRed = ({ titulo, servicios, className }) => (
  <ListaServiciosBase
    titulo={titulo}
    servicios={servicios}
    className={className}
    textoClass="textoarea3"
  />
);

export { ListaServicios, ListaServiciosCiber, ListaServiciosRed };

