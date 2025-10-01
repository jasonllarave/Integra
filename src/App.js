import React from 'react';
import { BrowserRouter,Routes, Route } from 'react-router-dom';
import ScrollToTop from './componentes/paginas/ScrollToTop';
import Nav from './componentes/navegacion/Nav';
import PaginaInicio from './componentes/paginas/PaginaInicio';
import Servicios from './componentes/paginas/Servicios';
import Sostenibilidad from './componentes/paginas/Sostenibilidad';
import DetalleSostenibilidad from './componentes/Cards/DetalleSostenibilidad';
import DesarrolloWeb from './componentes/paginas/paginasinicio/DesarrolloWeb';
import RedesConectividad from './componentes/paginas/paginasinicio/RedesConectictividad';
import Ciberseguridad from './componentes/paginas/paginasinicio/Ciberseguridad';  


function App() {
  return (
    <BrowserRouter>
    <ScrollToTop />
      <Nav />
      <Routes>
        <Route path="/" element={<PaginaInicio/>} />
        <Route path="/servicios" element={<Servicios/>} />
        <Route path="/sostenibilidad" element={<Sostenibilidad/>} />
        <Route path="/sostenibilidad/:id" element={<DetalleSostenibilidad />} />
        
        <Route path="/desarrolloweb" element={<DesarrolloWeb />} />
        <Route path="/redesconectividad" element={<RedesConectividad />} />
        <Route path="/ciberseguridad" element={<Ciberseguridad />} />
        </Routes>
    </BrowserRouter>
  );
}

export default App;
