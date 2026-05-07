import { useState, useEffect } from 'react';
import api from '../services/api';
import { Ticket, Calendar, MapPin, XCircle, Plane } from 'lucide-react';
import { motion } from 'framer-motion';
import './ClientDashboard.css';

const ClientDashboard = () => {
  const [reservas, setReservas] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    obtenerReservas();
  }, []);

  const obtenerReservas = async () => {
    try {
      const response = await api.get('/reservas');
      setReservas(response.data);
    } catch (err) {
      console.error('Error al obtener reservas', err);
    } finally {
      setCargando(false);
    }
  };

  const cancelarReserva = async (id) => {
    if (window.confirm('¿Estás seguro de cancelar esta reserva?')) {
      try {
        await api.put(`/reservas/${id}/cancel`);
        obtenerReservas();
      } catch (err) {
        alert('Error al cancelar la reserva');
      }
    }
  };

  if (cargando) return <div className="cargando text-center py-20" id="estado-cargando">Cargando tus viajes...</div>;

  return (
    <div className="panel-cliente">
      <div className="encabezado mb-10">
        <h1 className="titulo text-3xl font-bold">Mis Reservas</h1>
        <p className="subtitulo text-text-muted">Gestiona tus próximos viajes y consulta tu historial</p>
      </div>

      <div className="rejilla-reservas grid grid-cols-1 md:grid-cols-2 gap-6" id="lista-reservas-cliente">
        {reservas.map((res) => (
          <motion.div 
            key={res.ID_Reserva}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`tarjeta-reserva tarjeta relative overflow-hidden ${res.Estado_reserva === 'Cancelada' ? 'cancelada opacity-60 grayscale' : ''}`}
          >
            <div className="estado-contenedor absolute top-0 right-0 p-4">
              <span className={`etiqueta-estado text-[10px] font-bold px-2 py-1 rounded-full uppercase ${
                res.Estado_reserva === 'Confirmada' ? 'bg-success/10 text-success' : 'bg-error/10 text-error'
              }`}>
                {res.Estado_reserva}
              </span>
            </div>

            <div className="reserva-header flex items-center gap-4 mb-6">
              <div className="icono-contenedor bg-primary/10 p-3 rounded-xl text-primary">
                <Ticket className="h-6 w-6" />
              </div>
              <div>
                <p className="texto-muted text-xs text-text-muted font-bold uppercase tracking-wider">Código de Reserva</p>
                <h3 className="reserva-id text-xl font-bold">#SKY-{res.ID_Reserva.toString().padStart(5, '0')}</h3>
              </div>
            </div>

            <div className="vuelo-detalles bg-slate-50 rounded-xl p-4 mb-6">
              <div className="detalles-header flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <Plane className="h-4 w-4 text-primary" />
                  <span className="codigo-vuelo font-bold">{res.Vuelo.Codigo}</span>
                </div>
              </div>
              
              <div className="ruta-info flex justify-between items-center">
                <div className="origen">
                  <p className="etiqueta text-xs text-text-muted">Origen</p>
                  <p className="ciudad font-bold">{res.Vuelo.Origen}</p>
                </div>
                <div className="linea flex-1 h-px bg-border mx-4 relative">
                  <div className="avion-mid absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-50 px-1">
                    <Plane className="h-3 w-3 text-border" />
                  </div>
                </div>
                <div className="destino text-right">
                  <p className="etiqueta text-xs text-text-muted">Destino</p>
                  <p className="ciudad font-bold">{res.Vuelo.Destino}</p>
                </div>
              </div>
            </div>

            <div className="reserva-footer flex justify-between items-end">
              <div className="info-extra space-y-1">
                <div className="fecha flex items-center gap-2 text-sm text-text-muted">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(res.Vuelo.Hora_salida).toLocaleDateString()}</span>
                </div>
                <div className="asiento text-sm font-medium">Asiento: <span className="text-primary">{res.Asiento}</span></div>
              </div>

              {res.Estado_reserva === 'Confirmada' && (
                <button 
                  id={`btn-cancelar-${res.ID_Reserva}`}
                  onClick={() => cancelarReserva(res.ID_Reserva)}
                  className="boton-cancelar btn text-error hover:bg-error/10 text-sm px-3 py-2"
                >
                  <XCircle className="h-4 w-4" />
                  Cancelar
                </button>
              )}
            </div>
          </motion.div>
        ))}

        {reservas.length === 0 && (
          <div className="vacio text-center py-20 bg-white rounded-2xl border-2 border-dashed border-border" id="reservas-vacio">
            <Ticket className="h-16 w-16 mx-auto mb-4 text-text-muted opacity-20" />
            <p className="text-xl font-medium text-text-muted">Aún no tienes ninguna reserva</p>
            <p className="text-sm text-text-muted mt-1">¡Busca un vuelo y empieza tu aventura!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientDashboard;
