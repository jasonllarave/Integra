import React, { useState }  from 'react';
import { Link } from 'react-router-dom';
import '../styles/Nav.css'; 
import integra from '../assets/img/integra.png'; 
import { FaBars } from 'react-icons/fa';


function Nav() {
    const [menuAbierto, setMenuAbierto] = useState(false);
    const toggleMenu = () => {
    setMenuAbierto(!menuAbierto);
  };
  return (
    <nav className="navbar">
     <div className="navbar-logo">
      <img src={integra} alt="Logo de Integra S.A.S" className="logo" />
     </div>
      <div className={`navbar-links ${menuAbierto ? 'activo' : ''}`}>
      <Link to="/">Inicio</Link>
      <Link to="/servicios">Servicios</Link>
      <Link to="/sostenibilidad ">Sostenibilidad</Link>
       </div>
       <div className="menu-icon" onClick={toggleMenu}>
        <FaBars />
         </div>
    </nav>
  );
}

export default Nav;

