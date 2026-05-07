import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { UserPlus, Mail, Lock, User as UserIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import './Auth.css';

const Register = () => {
  const [formData, setFormData] = useState({
    Nombre: '',
    Correo: '',
    Contraseña: '',
    Rol: 'Cliente'
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.Nombre || !formData.Correo || !formData.Contraseña) {
      setError('Todos los campos son obligatorios');
      return;
    }

    try {
      await api.post('/auth/register', formData);
      navigate('/Login');
    } catch (err) {
      setError(err.response?.data?.message || 'Error al registrarse');
    }
  };

  return (
    <div className="contenedor-auth">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="tarjeta-auth"
        id="tarjeta-registro"
      >
        <div className="text-center mb-8">
          <div className="icono-auth">
            <UserPlus className="h-8 w-8" />
          </div>
          <h1 className="text-2xl font-bold">Crear Cuenta</h1>
          <p className="text-text-muted">Únete a nuestra aerolínea hoy mismo</p>
        </div>

        {error && (
          <div className="mb-4 rounded-xl bg-error/10 p-4 text-sm text-error text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} id="formulario-registro">
          <div className="grupo-input">
            <label>Nombre de Usuario</label>
            <div className="input-auth-wrapper">
              <UserIcon className="input-auth-icon" />
              <input
                id="nombre-input"
                type="text"
                className="input-auth-field"
                placeholder="Juan Perez"
                value={formData.Nombre}
                onChange={(e) => setFormData({ ...formData, Nombre: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grupo-input">
            <label>Correo Electrónico</label>
            <div className="input-auth-wrapper">
              <Mail className="input-auth-icon" />
              <input
                id="correo-reg-input"
                type="email"
                className="input-auth-field"
                placeholder="ejemplo@correo.com"
                value={formData.Correo}
                onChange={(e) => setFormData({ ...formData, Correo: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grupo-input">
            <label>Contraseña</label>
            <div className="input-auth-wrapper">
              <Lock className="input-auth-icon" />
              <input
                id="pass-reg-input"
                type="password"
                className="input-auth-field"
                placeholder="••••••••"
                value={formData.Contraseña}
                onChange={(e) => setFormData({ ...formData, Contraseña: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grupo-input">
            <label>Rol</label>
            <select
              id="rol-select"
              className="select-auth-field"
              value={formData.Rol}
              onChange={(e) => setFormData({ ...formData, Rol: e.target.value })}
            >
              <option value="Cliente">Cliente</option>
              <option value="Admin">Administrador</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary w-full mt-4" id="btn-registrar">
            Registrarse
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-text-muted">
          ¿Ya tienes una cuenta? {' '}
          <Link to="/Login" className="font-bold text-primary hover:underline">
            Inicia sesión aquí
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
