import { useState, useEffect } from 'react';
import api from '../services/api';
import { Plus, Edit, Trash, Plane, MapPin, Calendar, Clock, DollarSign } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [vuelos, setVuelos] = useState([]);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [vueloEditando, setVueloEditando] = useState(null);
  const [datosForm, setDatosForm] = useState({
    Codigo: '',
    Origen: '',
    Destino: '',
    Hora_salida: '',
    Hora_llegada: '',
    Capacidad: '',
    Precio: '',
    Estado: 'Programado'
  });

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

  const abrirModal = (vuelo = null) => {
    if (vuelo) {
      setVueloEditando(vuelo);
      setDatosForm({
        ...vuelo,
        Hora_salida: new Date(vuelo.Hora_salida).toISOString().slice(0, 16),
        Hora_llegada: new Date(vuelo.Hora_llegada).toISOString().slice(0, 16)
      });
    } else {
      setVueloEditando(null);
      setDatosForm({
        Codigo: '',
        Origen: '',
        Destino: '',
        Hora_salida: '',
        Hora_llegada: '',
        Capacidad: '',
        Precio: '',
        Estado: 'Programado'
      });
    }
    setModalAbierto(true);
  };

  const guardarVuelo = async (e) => {
    e.preventDefault();
    try {
      if (vueloEditando) {
        await api.put(`/vuelos/${vueloEditando.ID_Vuelo}`, datosForm);
      } else {
        await api.post('/vuelos', datosForm);
      }
      setModalAbierto(false);
      obtenerVuelos();
    } catch (err) {
      alert('Error al guardar el vuelo');
    }
  };

  const eliminarVuelo = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este vuelo?')) {
      try {
        await api.delete(`/vuelos/${id}`);
        obtenerVuelos();
      } catch (err) {
        alert('Error al eliminar');
      }
    }
  };

  return (
    <div className="panel-admin">
      <div className="encabezado flex justify-between items-center mb-8">
        <div>
          <h1 className="titulo text-3xl font-bold">Gestión de Vuelos</h1>
          <p className="subtitulo text-text-muted">Administra los vuelos disponibles en el sistema</p>
        </div>
        <button onClick={() => abrirModal()} className="boton-principal btn btn-primary" id="btn-nuevo-vuelo">
          <Plus className="h-5 w-5" />
          Nuevo Vuelo
        </button>
      </div>

      <div className="tarjeta-tabla tarjeta overflow-hidden p-0" id="tabla-vuelos-admin">
        <table className="tabla-admin w-full text-left">
          <thead className="cabecera-tabla bg-slate-50 border-b border-border">
            <tr>
              <th className="px-6 py-4 font-semibold text-sm">Código</th>
              <th className="px-6 py-4 font-semibold text-sm">Ruta</th>
              <th className="px-6 py-4 font-semibold text-sm">Horario</th>
              <th className="px-6 py-4 font-semibold text-sm">Precio</th>
              <th className="px-6 py-4 font-semibold text-sm text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="cuerpo-tabla divide-y divide-border">
            {vuelos.map((vuelo) => (
              <tr key={vuelo.ID_Vuelo} className="fila-vuelo hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-bold">{vuelo.Codigo}</td>
                <td className="px-6 py-4">
                  <div className="text-sm font-medium">{vuelo.Origen} → {vuelo.Destino}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-xs">{new Date(vuelo.Hora_salida).toLocaleString()}</div>
                </td>
                <td className="px-6 py-4 font-bold text-primary">${vuelo.Precio}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => abrirModal(vuelo)} className="p-2 text-primary hover:bg-primary/10 rounded-lg" title="Editar">
                      <Edit className="h-4 w-4" />
                    </button>
                    <button onClick={() => eliminarVuelo(vuelo.ID_Vuelo)} className="p-2 text-error hover:bg-error/10 rounded-lg" title="Eliminar">
                      <Trash className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modalAbierto && (
          <div className="modal-contenedor fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalAbierto(false)}
              className="fondo-modal absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="contenido-modal relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden"
              id="modal-formulario-vuelo"
            >
              <div className="px-8 py-6 border-b border-border bg-slate-50">
                <h2 className="titulo-modal text-xl font-bold">{vueloEditando ? 'Editar Vuelo' : 'Crear Nuevo Vuelo'}</h2>
              </div>
              
              <form onSubmit={guardarVuelo} className="p-8" id="form-vuelo">
                <div className="rejilla-form grid grid-cols-2 gap-6">
                  <div className="grupo-input">
                    <label>Código de Vuelo</label>
                    <input 
                      type="text" 
                      value={datosForm.Codigo} 
                      onChange={(e) => setDatosForm({...datosForm, Codigo: e.target.value})} 
                      required 
                    />
                  </div>
                  <div className="grupo-input">
                    <label>Precio</label>
                    <input 
                      type="number" 
                      value={datosForm.Precio} 
                      onChange={(e) => setDatosForm({...datosForm, Precio: e.target.value})} 
                      required 
                    />
                  </div>
                  <div className="grupo-input">
                    <label>Origen</label>
                    <input 
                      type="text" 
                      value={datosForm.Origen} 
                      onChange={(e) => setDatosForm({...datosForm, Origen: e.target.value})} 
                      required 
                    />
                  </div>
                  <div className="grupo-input">
                    <label>Destino</label>
                    <input 
                      type="text" 
                      value={datosForm.Destino} 
                      onChange={(e) => setDatosForm({...datosForm, Destino: e.target.value})} 
                      required 
                    />
                  </div>
                  <div className="grupo-input">
                    <label>Salida</label>
                    <input 
                      type="datetime-local" 
                      value={datosForm.Hora_salida} 
                      onChange={(e) => setDatosForm({...datosForm, Hora_salida: e.target.value})} 
                      required 
                    />
                  </div>
                  <div className="grupo-input">
                    <label>Llegada</label>
                    <input 
                      type="datetime-local" 
                      value={datosForm.Hora_llegada} 
                      onChange={(e) => setDatosForm({...datosForm, Hora_llegada: e.target.value})} 
                      required 
                    />
                  </div>
                  <div className="grupo-input">
                    <label>Capacidad</label>
                    <input 
                      type="number" 
                      value={datosForm.Capacidad} 
                      onChange={(e) => setDatosForm({...datosForm, Capacidad: e.target.value})} 
                      required 
                    />
                  </div>
                  <div className="grupo-input">
                    <label>Estado</label>
                    <select 
                      className="input-estilo w-full p-3 rounded-xl border border-border"
                      value={datosForm.Estado} 
                      onChange={(e) => setDatosForm({...datosForm, Estado: e.target.value})}
                    >
                      <option value="Programado">Programado</option>
                      <option value="Retrasado">Retrasado</option>
                      <option value="Cancelado">Cancelado</option>
                      <option value="Completado">Completado</option>
                    </select>
                  </div>
                </div>

                <div className="pie-modal flex justify-end gap-4 mt-8 pt-6 border-t border-border">
                  <button type="button" onClick={() => setModalAbierto(false)} className="btn bg-slate-100 hover:bg-slate-200" id="btn-cancelar-modal">
                    Cancelar
                  </button>
                  <button type="submit" className="boton-principal btn btn-primary" id="btn-guardar-vuelo">
                    {vueloEditando ? 'Actualizar' : 'Crear'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;
