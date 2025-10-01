import React from 'react';
import { Card, CardContent, Typography, CardActionArea } from '@mui/material';
import Box from '@mui/material/Box';
import html from '../assets/icons/html.png';
import ciberseguridad from '../assets/icons/ciberseguridad.png';
import redes from '../assets/icons/redes.png';
import { Link, useNavigate } from 'react-router-dom';

const datos = [
  {
    id: 'DesarrolloWeb',
    titulo: 'Desarrollo Web',
    descripcion: 'Creamos sitios y sistemas modernos adaptados a las necesidades de tu empresa.',
    icono: html,
    ruta: '/DesarrolloWeb',
    colorTexto: '#b65514ff' // ← define el color aquí
  },
  {
    id: 'Ciberseguridad',
    titulo: 'Ciberseguridad',
    descripcion: 'Protege tus datos y tu infraestructura con nuestras soluciones de seguridad digital.',
    icono: ciberseguridad,
    ruta: '/Ciberseguridad',
    colorTexto: '#b65514ff' 
  },
  {
    id: 'RedesConectividad',
    titulo: 'Redes y Conectividad',
    descripcion: 'Diseñamos y optimizamos redes empresariales eficientes y seguras.',
    icono: redes,
    ruta: '/RedesConectividad',
    colorTexto: '#b65514ff'
  }
];

export default function CardsInicioPagina() {
  const navigate = useNavigate();

  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'center', padding: '20px' }}>
      {datos.map((item) => (
        <Link
          to={`/${item.id}`}
          key={item.id}
          style={{ textDecoration: 'none', color: 'inherit' }} // ← evita que el <a> imponga un color
        >
          <Card
            sx={{
              maxWidth: 300,
              minHeight: 252,
             backgroundColor: 'transparent',
             background: 'linear-gradient(135deg, #f5c660ec, #ffffffd2, #f7f4a8e1, #e7ba5acc)',
              borderRadius: '1px',
              boxShadow: '0 7px 9px #f5c66091',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <CardActionArea onClick={() => navigate(item.ruta)}>
              <CardContent>
                <img
                  src={item.icono}
                  alt={item.titulo + ' icon'}
                  style={{ width: '100px', marginBottom: '10px', marginTop: '-5px' }}
                />
                <Typography gutterBottom variant="h6" component="div">
                  {item.titulo}
                </Typography>

                {/* Doble seguro: sx y style (por si hay CSS global con más especificidad) */}
                <Typography
                  variant="body2"
                  sx={{ color: item.colorTexto || 'text.secondary' }}
                  style={{ color: item.colorTexto || undefined }}
                >
                  {item.descripcion}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </Link>
      ))}
    </Box>
  );
}
