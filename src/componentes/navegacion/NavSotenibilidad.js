import * as React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import '../styles/Nav.css';

const tarjetas = [
  {
    id: 'Conectividad Inclusiva',
    titulo: 'Conectividad Inclusiva',
  },
  {
    id: 'Reciclaje Tecnologico', 
    titulo: 'Reciclaje Tecnologico',
  },
  {
    id: 'Eficiencia Energética Digital',
    titulo: 'Eficiencia Energética',
  },
  {
    id: 'Digitalización Responsable',
    titulo: 'Digitalización Responsable',
  },
  {
    id: 'Automatización Sustentable',
    titulo: 'Automatización Sustentable',
  }
];

export default function NavSostenibilidad() {
  const navigate = useNavigate();
  const { id } = useParams();
  
  // Encontrar el índice actual basado en el ID de la URL
  const currentIndex = tarjetas.findIndex(tarjeta => tarjeta.id === id);
  const [value, setValue] = React.useState(currentIndex >= 0 ? currentIndex : 0);

  // Actualizar el valor cuando cambie la URL
  React.useEffect(() => {
    const newIndex = tarjetas.findIndex(tarjeta => tarjeta.id === id);
    if (newIndex >= 0) {
      setValue(newIndex);
    }
  }, [id]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
    const selectedTarjeta = tarjetas[newValue];
    navigate(`/sostenibilidad/${selectedTarjeta.id}`);
  };

  return (
    <Box className='NavSost'>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs 
          value={value} 
          onChange={handleChange} 
          aria-label="sostenibilidad tabs"
          variant="scrollable"
          scrollButtons="auto"
          
        >
          {tarjetas.map((tarjeta, index) => (
            <Tab 
              key={tarjeta.id}
              label={tarjeta.titulo}
              id={`tab-${index}`}
              aria-controls={`tabpanel-${index}`}
            />
          ))}
        </Tabs>
      </Box>
    </Box>
  );
}  