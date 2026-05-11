import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { ArrowLeft, Plane, MapPin, Calendar, Clock, DollarSign, Info, CheckCircle } from 'lucide-react';
import './EditFlight.css';

const EditFlight = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cargando, setCargando] = useState(id ? true : false);
  const [exito, setExito] = useState(false);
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

  const [errores, setErrores] = useState({});
  const [mostrarConfirmacion, setMostrarConfirmacion] = useState(false);

  useEffect(() => {
    if (id) {
      obtenerVuelo();
    }
  }, [id]);

  const formatFechaParaInput = (fechaStr) => {
    if (!fechaStr) return '';
    try {
      const fecha = new Date(fechaStr);
      return !isNaN(fecha.getTime()) ? fecha.toISOString().slice(0, 16) : '';
    } catch (e) {
      return '';
    }
  };

  const obtenerVuelo = async () => {
    try {
      const response = await api.get(`/vuelos`);
      if (response.data && Array.isArray(response.data)) {
        const vuelo = response.data.find(v => v.ID_Vuelo === parseInt(id));
        if (vuelo) {
          setDatosForm({
            ...vuelo,
            Hora_salida: formatFechaParaInput(vuelo.Hora_salida),
            Hora_llegada: formatFechaParaInput(vuelo.Hora_llegada)
          });
        }
      }
    } catch (err) {
      console.error('Error al obtener el vuelo', err);
    } finally {
      setCargando(false);
    }
  };

  const validarFormulario = () => {
    const newErrors = {};
    if (!datosForm.Codigo) newErrors.Codigo = 'El código es obligatorio';
    if (!datosForm.Origen) newErrors.Origen = 'El origen es obligatorio';
    if (!datosForm.Destino) newErrors.Destino = 'El destino es obligatorio';
    if (datosForm.Origen && datosForm.Destino && datosForm.Origen === datosForm.Destino) {
      newErrors.Destino = 'El destino no puede ser igual al origen';
    }
    
    if (datosForm.Hora_salida && datosForm.Hora_llegada) {
      const salida = new Date(datosForm.Hora_salida);
      const llegada = new Date(datosForm.Hora_llegada);
      if (llegada <= salida) newErrors.Hora_llegada = 'La llegada debe ser posterior a la salida';
    }
    
    if (!datosForm.Precio || datosForm.Precio <= 0) newErrors.Precio = 'El precio debe ser mayor a 0';
    if (!datosForm.Capacidad || datosForm.Capacidad <= 0) newErrors.Capacidad = 'La capacidad debe ser mayor a 0';

    setErrores(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePreSubmit = (e) => {
    e.preventDefault();
    if (validarFormulario()) {
      setMostrarConfirmacion(true);
    }
  };

  const confirmarCambios = async () => {
    try {
      if (id) {
        await api.put(`/vuelos/${id}`, datosForm);
      } else {
        await api.post('/vuelos', datosForm);
      }
      setExito(true);
      setMostrarConfirmacion(false);
      setTimeout(() => navigate('/Admin'), 2000);
    } catch (err) {
      alert(err.response?.data?.message || 'Error al procesar la solicitud');
    }
  };

  if (cargando) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600 mx-auto mt-20"></div>
    </div>
  );

  return (
    <div className="edit-flight-page">
      <div className="container" style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 1rem' }}>
        <button onClick={() => navigate('/Admin')} className="btn-back">
          <ArrowLeft size={18} /> Volver al Dashboard
        </button>

        <div className="edit-card">
          <div className="edit-card-header">
            <div className="header-text">
              <h1>{id ? 'Actualizar Vuelo' : 'Nuevo Registro'}</h1>
              <p>Gestión de parámetros técnicos y operativos</p>
            </div>
            <Plane size={48} className="header-icon" />
          </div>

          {exito ? (
            <div className="success-message">
              <CheckCircle size={64} color="#10b981" />
              <h2>¡Proceso Exitoso!</h2>
              <p>Los datos han sido guardados. Redirigiendo...</p>
            </div>
          ) : (
            <form onSubmit={handlePreSubmit} className="edit-form">
              <div className="form-grid">
                <div className="form-section">
                  <h3 className="section-title"><Info size={18} /> Información Básica</h3>
                  
                  <div className="form-group">
                    <label className="label-style">Código de Vuelo</label>
                    <input 
                      type="text" 
                      value={datosForm.Codigo} 
                      onChange={(e) => setDatosForm({...datosForm, Codigo: e.target.value})} 
                      className={`input-style ${errores.Codigo ? 'error' : ''}`}
                    />
                    {errores.Codigo && <span className="error-text">{errores.Codigo}</span>}
                  </div>

                  <div className="grid-2">
                    <div className="form-group">
                      <label className="label-style">Origen</label>
                      <input 
                        type="text" value={datosForm.Origen} 
                        onChange={(e) => setDatosForm({...datosForm, Origen: e.target.value})} 
                        className={`input-style ${errores.Origen ? 'error' : ''}`}
                      />
                      {errores.Origen && <span className="error-text">{errores.Origen}</span>}
                    </div>
                    <div className="form-group">
                      <label className="label-style">Destino</label>
                      <input 
                        type="text" value={datosForm.Destino} 
                        onChange={(e) => setDatosForm({...datosForm, Destino: e.target.value})} 
                        className={`input-style ${errores.Destino ? 'error' : ''}`}
                      />
                      {errores.Destino && <span className="error-text">{errores.Destino}</span>}
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="label-style">Estado del Vuelo</label>
                    <select 
                      value={datosForm.Estado} 
                      onChange={(e) => setDatosForm({...datosForm, Estado: e.target.value})}
                      className="input-style select-style"
                    >
                      <option value="Programado">Programado</option>
                      <option value="Retrasado">Retrasado</option>
                      <option value="Cancelado">Cancelado</option>
                      <option value="Completado">Completado</option>
                    </select>
                  </div>
                </div>

                <div className="form-section">
                  <h3 className="section-title"><DollarSign size={18} /> Valores y Capacidad</h3>

                  <div className="form-group">
                    <label className="label-style">Precio (USD): <b>${datosForm.Precio}</b></label>
                    <div className="flex gap-4">
                      <input 
                        type="range" min="50" max="2500" step="10"
                        value={datosForm.Precio} 
                        onChange={(e) => setDatosForm({...datosForm, Precio: e.target.value})}
                        style={{ flex: 1 }}
                      />
                      <input 
                        type="number" value={datosForm.Precio} 
                        onChange={(e) => setDatosForm({...datosForm, Precio: e.target.value})}
                        className={`input-style ${errores.Precio ? 'error' : ''}`}
                        style={{ width: '80px', textAlign: 'center' }}
                      />
                    </div>
                    {errores.Precio && <span className="error-text">{errores.Precio}</span>}
                  </div>

                  <div className="form-group">
                    <label className="label-style">Capacidad (Pasajeros)</label>
                    <input 
                      type="number" value={datosForm.Capacidad} 
                      onChange={(e) => setDatosForm({...datosForm, Capacidad: e.target.value})}
                      className={`input-style ${errores.Capacidad ? 'error' : ''}`}
                    />
                    {errores.Capacidad && <span className="error-text">{errores.Capacidad}</span>}
                  </div>

                  <div className="grid-2">
                    <div className="form-group">
                      <label className="label-style">Salida</label>
                      <input 
                        type="datetime-local" value={datosForm.Hora_salida} 
                        onChange={(e) => setDatosForm({...datosForm, Hora_salida: e.target.value})}
                        className="input-style"
                      />
                    </div>
                    <div className="form-group">
                      <label className="label-style">Llegada</label>
                      <input 
                        type="datetime-local" value={datosForm.Hora_llegada} 
                        onChange={(e) => setDatosForm({...datosForm, Hora_llegada: e.target.value})}
                        className={`input-style ${errores.Hora_llegada ? 'error' : ''}`}
                      />
                      {errores.Hora_llegada && <span className="error-text">{errores.Hora_llegada}</span>}
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-actions">
                <button type="button" onClick={() => navigate('/Admin')} className="btn-discard">
                  Descartar
                </button>
                <button type="submit" className="btn-save">
                  {id ? 'Confirmar Cambios' : 'Confirmar Registro'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {mostrarConfirmacion && (
        <div className="confirm-overlay">
          <div className="confirm-modal">
            <Info size={48} color="#2563eb" style={{ marginBottom: '1rem' }} />
            <h3>¿Confirmar cambios?</h3>
            <p>Estás a punto de actualizar la información de este vuelo en la base de datos.</p>
            <div className="confirm-buttons">
              <button onClick={() => setMostrarConfirmacion(false)} className="btn-no">Cancelar</button>
              <button onClick={confirmarCambios} className="btn-yes">Sí, Guardar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditFlight;
