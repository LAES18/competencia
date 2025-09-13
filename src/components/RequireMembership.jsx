import { useEffect, useState } from 'react';

export default function RequireMembership({ children }) {
  const [hasMembership, setHasMembership] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  useEffect(() => {
    async function checkMembership() {
      setLoading(true);
      // Permitir acceso total al admin
      let isAdmin = false;
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        isAdmin = payload.role === 'admin';
      } catch {}
      if (isAdmin) {
        setHasMembership(true);
        setLoading(false);
        return;
      }
      const res = await fetch('http://localhost:4000/api/memberships/active', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      setHasMembership(!!data && data.status === 'activa');
      setLoading(false);
    }
    if (token) checkMembership();
    else setHasMembership(false);
  }, [token]);

  if (loading) return <div className="container py-5"><div className="alert alert-info">Verificando membresía...</div></div>;
  if (!hasMembership) return <div className="container py-5"><div className="alert alert-warning">Debes tener una membresía activa para acceder a este servicio.</div></div>;
  return children;
}
