import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Plane, User, LogOut, LayoutDashboard } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/Login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="logo-container">
          <Plane className="h-8 w-8" />
          <span>SkyLink</span>
        </Link>

        <div className="nav-links">
          <Link to="/" className="nav-item">Vuelos</Link>
          
          {user ? (
            <>
              {user.Rol === 'Admin' ? (
                <Link to="/Admin" className="nav-item flex items-center gap-2" id="enlace-admin">
                  <LayoutDashboard className="h-5 w-5" />
                  Admin
                </Link>
              ) : (
                <Link to="/dashboard" className="nav-item flex items-center gap-2" id="enlace-mis-reservas">
                  <User className="h-5 w-5" />
                  Mis Reservas
                </Link>
              )}
              <button 
                onClick={handleLogout}
                className="btn-logout"
              >
                <LogOut className="h-5 w-5" />
                Salir
              </button>
            </>
          ) : (
            <div className="flex items-center gap-4">
              <Link to="/Login" className="nav-item">Iniciar Sesión</Link>
              <Link to="/Register" className="btn btn-primary">Registrarse</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
