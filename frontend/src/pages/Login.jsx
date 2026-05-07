import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { LogIn, Mail, Lock } from 'lucide-react';
import { motion } from 'framer-motion';
import './Auth.css';

const Login = () => {
  const [Correo, setCorreo] = useState('');
  const [Contraseña, setContraseña] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    if (!Correo || !Contraseña) {
      setError('Todos los campos son obligatorios');
      return;
    }

    try {
      const response = await api.post('/auth/login', { Correo, Contraseña });
      login(response.data.user, response.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Error al iniciar sesión');
    }
  };

  return (
    <div className="contenedor-auth">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="tarjeta-auth"
        id="tarjeta-login"
      >
        <div className="text-center mb-8">
          <div className="icono-auth">
            <LogIn className="h-8 w-8" />
          </div>
          <h1 className="text-2xl font-bold">Bienvenido</h1>
          <p className="text-text-muted">Ingresa tus credenciales para continuar</p>
        </div>

        {error && (
          <div className="mb-4 rounded-xl bg-error/10 p-4 text-sm text-error text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} id="formulario-login">
          <div className="grupo-input">
            <label>Correo Electrónico</label>
            <div className="input-auth-wrapper">
              <Mail className="input-auth-icon" />
              <input
                id="correo-input"
                type="email"
                className="input-auth-field"
                placeholder="tu@correo.com"
                value={Correo}
                onChange={(e) => setCorreo(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grupo-input">
            <label>Contraseña</label>
            <div className="input-auth-wrapper">
              <Lock className="input-auth-icon" />
              <input
                id="pass-input"
                type="password"
                className="input-auth-field"
                placeholder="••••••••"
                value={Contraseña}
                onChange={(e) => setContraseña(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-full mt-4" id="btn-entrar">
            Iniciar Sesión
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-text-muted">
          ¿No tienes una cuenta? {' '}
          <Link to="/Register" className="font-bold text-primary hover:underline">
            Regístrate aquí
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
