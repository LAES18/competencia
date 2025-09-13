import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

// Hook para manejar el colapso del navbar en React
function useNavbarCollapse() {
  const [collapsed, setCollapsed] = useState(true);
  const toggle = () => setCollapsed((c) => !c);
  const close = () => setCollapsed(true);
  return { collapsed, toggle, close };
}



export default function Navbar() {
  const [isAuth, setIsAuth] = useState(!!localStorage.getItem('token'));
  const [userName, setUserName] = useState('');
  const navigate = useNavigate();
  const { collapsed, toggle, close } = useNavbarCollapse();

  useEffect(() => {
    const onStorage = () => setIsAuth(!!localStorage.getItem('token'));
    window.addEventListener('storage', onStorage);
    // Leer nombre del usuario del token
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUserName(payload.name || payload.email || 'Usuario');
      } catch {
        setUserName('Usuario');
      }
    } else {
      setUserName('');
    }
    return () => window.removeEventListener('storage', onStorage);
  }, [isAuth]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuth(false);
    setUserName('');
    navigate('/login');
    close();
  };

  // Leer el rol desde localStorage
  const role = typeof window !== 'undefined' ? localStorage.getItem('role') : null;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark" style={{ background: 'var(--eco-green)' }}>
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/" onClick={close}>EcoBici</Link>
        <button className="navbar-toggler" type="button" aria-label="Toggle navigation" aria-expanded={!collapsed} onClick={toggle}>
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse${collapsed ? '' : ' show'}`} id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/stations" onClick={close}>Estaciones</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/routes" onClick={close}>Rutas</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/co2" onClick={close}>CO₂ Reducido</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/bike-type" onClick={close}>Tipo de Bicicleta</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/usage-history" onClick={close}>Histórico</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/reports" onClick={close}>Reportes</Link>
            </li>
            {role === 'admin' && (
              <li className="nav-item">
                <Link className="nav-link" to="/users-catalog" onClick={close}>Usuarios</Link>
              </li>
            )}
            <li className="nav-item">
              <Link className="nav-link" to="/bikes-catalog" onClick={close}>Bicicletas</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/stations-catalog" onClick={close}>Catálogo Estaciones</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/gamification" onClick={close}>Gamificación</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/profile" onClick={close}>Mi Perfil</Link>
            </li>
          </ul>
          <ul className="navbar-nav mb-2 mb-lg-0">
            {!isAuth ? null : (
              <>
                <li className="nav-item d-flex align-items-center">
                  <span className="nav-link text-white">👤 {userName}</span>
                </li>
                <li className="nav-item">
                  <button className="btn btn-outline-light ms-2" onClick={handleLogout}>Cerrar Sesión</button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
