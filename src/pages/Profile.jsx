import { useEffect, useState } from 'react';

export default function Profile() {
  const [membership, setMembership] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  useEffect(() => {
    async function fetchMembership() {
      setLoading(true);
      const res = await fetch('http://localhost:4000/api/memberships/active', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      setMembership(data);
      setLoading(false);
    }
    if (token) fetchMembership();
  }, [token]);

  return (
    <div className="container py-5">
      <h2>Mi Perfil</h2>
      <div className="card p-4" style={{ maxWidth: 500 }}>
        <h5 className="mb-3">Estado de Membresía</h5>
        {loading ? (
          <div className="alert alert-info">Cargando...</div>
        ) : membership ? (
          <div>
            <div><b>Tipo:</b> {membership.type}</div>
            <div><b>Vigencia:</b> {new Date(membership.startDate).toLocaleDateString()} al {new Date(membership.endDate).toLocaleDateString()}</div>
            <div><b>Estado:</b> <span className={membership.status === 'activa' ? 'text-success' : 'text-danger'}>{membership.status}</span></div>
          </div>
        ) : (
          <div className="alert alert-warning">No tienes membresía activa.</div>
        )}
      </div>
    </div>
  );
}
