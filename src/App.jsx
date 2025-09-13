
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import './App.css';

// Páginas base (se crearán después)
import Home from './pages/Home';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import ResetPassword from './pages/ResetPassword';
import Membership from './pages/Membership';
import Stations from './pages/Stations';
import RoutesPage from './pages/RoutesPage';
import CO2 from './pages/CO2';
import BikeType from './pages/BikeType';
import UsageHistory from './pages/UsageHistory';
import Reports from './pages/Reports';
import UsersCatalog from './pages/UsersCatalog';
import BikesCatalog from './pages/BikesCatalog';
import StationsCatalog from './pages/StationsCatalog';
import Gamification from './pages/Gamification';



// Componente para proteger rutas privadas
function PrivateRoute({ children }) {
  const token = localStorage.getItem('token');
  const location = useLocation();
  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
}

function App() {
  const [isAuth, setIsAuth] = useState(!!localStorage.getItem('token'));
  const location = useLocation();
  useEffect(() => {
    const onStorage = () => setIsAuth(!!localStorage.getItem('token'));
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Ocultar Navbar solo si NO está autenticado y está en login o reset-password
  const hideNavbar = (!isAuth && (location.pathname === '/login' || location.pathname === '/reset-password'));

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
          <Route path="/login" element={isAuth ? <Navigate to="/" /> : <Login />} />
          <Route path="/register" element={isAuth ? <Navigate to="/" /> : <Register />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/" element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          } />
          <Route path="/membership" element={<Membership />} />
          <Route path="/stations" element={<PrivateRoute><Stations /></PrivateRoute>} />
          <Route path="/routes" element={<PrivateRoute><RoutesPage /></PrivateRoute>} />
          <Route path="/co2" element={<PrivateRoute><CO2 /></PrivateRoute>} />
          <Route path="/bike-type" element={<PrivateRoute><BikeType /></PrivateRoute>} />
          <Route path="/usage-history" element={<PrivateRoute><UsageHistory /></PrivateRoute>} />
          <Route path="/reports" element={<PrivateRoute><Reports /></PrivateRoute>} />
          <Route path="/users-catalog" element={<PrivateRoute><UsersCatalog /></PrivateRoute>} />
          <Route path="/bikes-catalog" element={<PrivateRoute><BikesCatalog /></PrivateRoute>} />
          <Route path="/stations-catalog" element={<PrivateRoute><StationsCatalog /></PrivateRoute>} />
          <Route path="/gamification" element={<PrivateRoute><Gamification /></PrivateRoute>} />
          {/* Redirección por defecto */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </>
    );
}

export default App
