import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Membership() {
  const [type, setType] = useState('mensual');
  const [price, setPrice] = useState(50);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleTypeChange = (e) => {
    const t = e.target.value;
    setType(t);
    setPrice(t === 'mensual' ? 50 : 500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Obtener userId del token
    const token = localStorage.getItem('token');
    let userId = null;
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        userId = payload.id;
      } catch {}
    }
    if (!userId) {
      // Redirigir a login y luego volver aquí
      navigate('/login', { state: { from: '/membership' } });
      return;
    }
    try {
      const res = await fetch('http://localhost:4000/api/memberships', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ userId, type, price, startDate, endDate })
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('¡Pago realizado con éxito!');
        // Refrescar la página para que el estado de membresía se actualice en Home y otros componentes
        setTimeout(() => window.location.href = '/', 1200);
      } else setMessage(data.message || 'Error al pagar membresía');
    } catch (err) {
      setMessage('Error de conexión');
    }
  };

  return (
    <div className="container py-5">
      <h2>Pago de Membresía</h2>
      <form className="card p-4 mx-auto" style={{ maxWidth: 400 }} onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Tipo de membresía</label>
          <select className="form-select" value={type} onChange={handleTypeChange}>
            <option value="mensual">Mensual (Q50)</option>
            <option value="anual">Anual (Q500)</option>
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">Fecha de inicio</label>
          <input type="date" className="form-control" value={startDate} onChange={e => setStartDate(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Fecha de fin</label>
          <input type="date" className="form-control" value={endDate} onChange={e => setEndDate(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Precio</label>
          <input type="number" className="form-control" value={price} readOnly />
        </div>
        <button className="btn btn-success w-100" type="submit">Pagar</button>
        {message && <div className="alert alert-info mt-3">{message}</div>}
      </form>
    </div>
  );
}