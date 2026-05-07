import { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { PlaneTakeoff, PlaneLanding, Calendar, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import './Home.css';

const Home = () => {
  const [vuelos, setVuelos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const { user } = useAuth();
  const [estadoReserva, setEstadoReserva] = useState(null);

  useEffect(() => {
    obtenerVuelos();
  }, []);

  const obtenerVuelos = async () => {
    try {
      const response = await api.get('/vuelos');
      setVuelos(response.data);
    } catch (err) {
      console.error('Error al obtener vuelos', err);
    }
  };

  const reservarVuelo = async (ID_Vuelo) => {
    if (!user) {
      alert('Por favor inicia sesión para reservar');
      return;
    }
    try {
      await api.post('/reservas', { ID_Vuelo, Asiento: 'A1' });
      setEstadoReserva({ tipo: 'exito', mensaje: '¡Vuelo reservado con éxito!' });
      setTimeout(() => setEstadoReserva(null), 3000);
    } catch (err) {
      setEstadoReserva({ tipo: 'error', mensaje: err.response?.data?.message || 'Error al reservar' });
      setTimeout(() => setEstadoReserva(null), 3000);
    }
  };

  const vuelosFiltrados = vuelos.filter(f => 
    f.Destino.toLowerCase().includes(busqueda.toLowerCase()) ||
    f.Origen.toLowerCase().includes(busqueda.toLowerCase()) ||
    f.Codigo.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="contenedor-principal">
      {/* Hero Section */}
      <header className="hero-section" id="hero-vuelos">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="hero-title"
        >
          Encuentra tu próximo destino
        </motion.h1>
        <p className="hero-subtitle">Reserva vuelos a todo el mundo con SkyLink de la manera más rápida y segura</p>
        
        <div className="contenedor-busqueda max-w-2xl mx-auto relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
          <input 
            id="input-busqueda"
            type="text" 
            placeholder="Buscar por ciudad, destino o código..."
            className="input-estilo w-full pl-12 pr-4 py-4 rounded-full shadow-lg border-none outline-none focus:ring-2 ring-primary/20 text-lg"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
      </header>

      {estadoReserva && (
        <div className={`alerta-flotante fixed top-24 right-8 z-50 p-4 rounded-xl shadow-xl text-white ${estadoReserva.tipo === 'exito' ? 'bg-success' : 'bg-error'}`}>
          {estadoReserva.mensaje}
        </div>
      )}

      {/* Flight Grid */}
      <div className="vuelos-grid" id="lista-vuelos">
        {vuelosFiltrados.map((vuelo) => (
          <motion.article 
            key={vuelo.ID_Vuelo}
            whileHover={{ y: -8 }}
            className="vuelo-card"
          >
            <div className="vuelo-header">
              <div>
                <span className="etiqueta-vuelo bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-full uppercase">
                  Vuelo
                </span>
                <h3 className="codigo-vuelo text-xl font-bold mt-2">{vuelo.Codigo}</h3>
              </div>
              <span className="precio-tag">${vuelo.Precio}</span>
            </div>

            <div className="vuelo-detalle">
              <div className="origen">
                <PlaneTakeoff className="h-6 w-6 mx-auto text-text-muted mb-1" />
                <p className="ciudad-nombre">{vuelo.Origen}</p>
                <p className="hora text-xs text-text-muted">{new Date(vuelo.Hora_salida).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
              </div>
              
              <div className="separador flex-1 border-t-2 border-dashed border-border mx-4 relative">
                <div className="icono-avion absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-2">
                  <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Directo</span>
                </div>
              </div>

              <div className="destino">
                <PlaneLanding className="h-6 w-6 mx-auto text-text-muted mb-1" />
                <p className="ciudad-nombre">{vuelo.Destino}</p>
                <p className="hora text-xs text-text-muted">{new Date(vuelo.Hora_llegada).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
              </div>
            </div>

            <div className="info-fecha flex items-center gap-2 text-sm text-text-muted mb-6">
              <Calendar className="h-4 w-4" />
              <span>{new Date(vuelo.Hora_salida).toLocaleDateString()}</span>
            </div>

            <button 
              id={`btn-reservar-${vuelo.ID_Vuelo}`}
              onClick={() => reservarVuelo(vuelo.ID_Vuelo)}
              className="boton-principal w-full py-3 btn btn-primary"
            >
              Reservar Ahora
            </button>
          </motion.article>
        ))}
      </div>

      {vuelosFiltrados.length === 0 && (
        <div className="sin-resultados text-center py-20 opacity-50" id="vuelos-vacio">
          <PlaneTakeoff className="h-16 w-16 mx-auto mb-4" />
          <p className="text-xl font-medium">No se encontraron vuelos disponibles</p>
        </div>
      )}
    </div>
  );
};

export default Home;
