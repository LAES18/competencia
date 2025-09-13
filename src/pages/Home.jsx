import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const [showMembership, setShowMembership] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setShowMembership(true);
      return;
    }
    let isAdmin = false;
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      isAdmin = payload.role === 'admin';
    } catch {}
    if (isAdmin) return;
    fetch('http://localhost:4000/api/memberships/active', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        if (!data || data.status !== 'activa') setShowMembership(true);
      });
  }, []);

  const handleMembershipClick = () => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login', { state: { from: '/membership' } });
    } else {
      navigate('/membership');
    }
  };

  return (
    <div className="container py-5">
      <h1 className="mb-4 text-success">EcoBici Puerto Barrios</h1>
      <p className="lead">Bienvenido al sistema de bicicletas compartidas para una ciudad más verde y sostenible.</p>
      {showMembership && (
        <div className="alert alert-success mt-4 text-center">
          <b>¡Activa tu membresía para disfrutar de todos los servicios!</b><br />
          <button className="btn btn-success mt-2" onClick={handleMembershipClick}>Pagar o activar membresía</button>
        </div>
      )}
    </div>
  );
}