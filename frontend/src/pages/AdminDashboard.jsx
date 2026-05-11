import { useState, useEffect } from 'react';
import api from '../services/api';
import { Plus, Edit, Trash, Plane, MapPin, Calendar, Clock, DollarSign, Search, Filter, Info, ChevronRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './AdminDashboard.css';

import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [vuelos, setVuelos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    obtenerVuelos();
  }, []);

  const obtenerVuelos = async () => {
    setCargando(true);
    try {
      const response = await api.get('/vuelos');
      setVuelos(response.data);
    } catch (err) {
      console.error('Error al obtener vuelos', err);
    } finally {
      setCargando(false);
    }
  };

  const irAEditar = (id = null) => {
    if (id) {
      navigate(`/EditFlight/${id}`);
    } else {
      navigate('/AddFlight');
    }
  };

  const eliminarVuelo = async (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este vuelo permanentemente?')) {
      try {
        await api.delete(`/vuelos/${id}`);
        obtenerVuelos();
      } catch (err) {
        alert('Error al eliminar el vuelo');
      }
    }
  };

  const vuelosFiltrados = vuelos.filter(v => 
    v.Codigo.toLowerCase().includes(busqueda.toLowerCase()) ||
    v.Origen.toLowerCase().includes(busqueda.toLowerCase()) ||
    v.Destino.toLowerCase().includes(busqueda.toLowerCase())
  );

  const stats = {
    total: vuelos.length,
    programados: vuelos.filter(v => v.Estado === 'Programado').length,
    retrasados: vuelos.filter(v => v.Estado === 'Retrasado').length,
    completados: vuelos.filter(v => v.Estado === 'Completado').length
  };

  return (
    <div className="panel-admin">
      <header className="admin-header">
        <div className="header-info">
          <h1 className="text-3xl font-bold text-slate-800">Panel de Control</h1>
          <p className="text-slate-500">Gestión centralizada de operaciones de vuelo</p>
        </div>
        <button onClick={() => irAEditar()} className="btn-add-flight">
          <Plus className="w-5 h-5" />
          <span>Registrar Vuelo</span>
        </button>
      </header>

      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon bg-blue-100 text-blue-600"><Plane /></div>
          <div className="stat-content">
            <span className="stat-label">Total Vuelos</span>
            <span className="stat-value">{stats.total}</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon bg-green-100 text-green-600"><Calendar /></div>
          <div className="stat-content">
            <span className="stat-label">Programados</span>
            <span className="stat-value">{stats.programados}</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon bg-amber-100 text-amber-600"><Clock /></div>
          <div className="stat-content">
            <span className="stat-label">Retrasados</span>
            <span className="stat-value">{stats.retrasados}</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon bg-purple-100 text-purple-600"><DollarSign /></div>
          <div className="stat-content">
            <span className="stat-label">Ingresos Potenciales</span>
            <span className="stat-value">${vuelos.reduce((acc, v) => acc + parseFloat(v.Precio), 0).toLocaleString()}</span>
          </div>
        </div>
      </section>

      <main className="content-area">
        <div className="table-controls">
          <div className="search-wrapper">
            <Search className="search-icon" />
            <input 
              type="text" 
              placeholder="Buscar por código, origen o destino..." 
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="search-input"
            />
          </div>
          <button className="btn-filter">
            <Filter className="w-4 h-4" />
            Filtrar
          </button>
        </div>

        <div className="table-container shadow-sm border border-slate-200 rounded-xl overflow-hidden bg-white">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Vuelo</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Ruta</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Horario</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Estado</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Precio</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <AnimatePresence>
                {cargando ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-12 text-center">
                      <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto"></div>
                      <p className="mt-4 text-slate-500">Cargando flota de vuelos...</p>
                    </td>
                  </tr>
                ) : vuelosFiltrados.length > 0 ? (
                  vuelosFiltrados.map((vuelo) => (
                    <motion.tr 
                      key={vuelo.ID_Vuelo}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="hover:bg-slate-50/50 transition-colors group"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                            {vuelo.Codigo.substring(0, 2)}
                          </div>
                          <span className="font-bold text-slate-700">{vuelo.Codigo}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-sm font-semibold text-slate-700">{vuelo.Origen}</span>
                          <span className="text-xs text-slate-400 flex items-center gap-1">
                            <ChevronRight className="w-3 h-3" /> {vuelo.Destino}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-sm text-slate-600">{new Date(vuelo.Hora_salida).toLocaleDateString()}</span>
                          <span className="text-xs font-medium text-slate-400">{new Date(vuelo.Hora_salida).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`badge-status status-${vuelo.Estado.toLowerCase()}`}>
                          {vuelo.Estado}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-bold text-slate-800">
                        ${parseFloat(vuelo.Precio).toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => irAEditar(vuelo.ID_Vuelo)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg" title="Editar">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button onClick={() => eliminarVuelo(vuelo.ID_Vuelo)} className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg" title="Eliminar">
                            <Trash className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                      No se encontraron vuelos que coincidan con la búsqueda.
                    </td>
                  </tr>
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
