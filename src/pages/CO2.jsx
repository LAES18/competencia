import { useState } from 'react';

export default function CO2() {
  const [km, setKm] = useState('');
  const [co2, setCo2] = useState(null);
  const [message, setMessage] = useState('');

  // Promedio: 0.21 kg CO2/km (auto)
  const CO2_PER_KM = 0.21;

  const handleSubmit = (e) => {
    e.preventDefault();
    const kmNum = parseFloat(km);
    if (isNaN(kmNum) || kmNum <= 0) {
      setMessage('Ingresa una cantidad válida de kilómetros.');
      setCo2(null);
      return;
    }
    const saved = kmNum * CO2_PER_KM;
    setCo2(saved);
    setMessage('');
  };

  return (
    <div className="container py-5">
      <h2>Cálculo de CO₂ Reducido</h2>
      <form className="card p-4 mx-auto" style={{ maxWidth: 400 }} onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Kilómetros recorridos en bicicleta</label>
          <input type="number" className="form-control" value={km} onChange={e => setKm(e.target.value)} min="0" step="0.1" required />
        </div>
        <button className="btn btn-success w-100" type="submit">Calcular</button>
        {message && <div className="alert alert-danger mt-3">{message}</div>}
        {co2 !== null && (
          <div className="alert alert-success mt-3">
            <strong>¡Felicidades!</strong> Has evitado emitir <span className="fw-bold">{co2.toFixed(2)} kg</span> de CO₂ usando bicicleta 🚲🌱
          </div>
        )}
      </form>
      <div className="mt-4 text-center">
        <p className="text-muted">Cada kilómetro en bicicleta evita en promedio 0.21 kg de CO₂ comparado con un auto.</p>
      </div>
    </div>
  );
}