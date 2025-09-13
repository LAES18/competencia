import { useState } from 'react';

export default function Reports() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [report, setReport] = useState(null);
  const [income, setIncome] = useState(null);
  const [co2, setCo2] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleBikesUsed = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setReport(null);
    setCo2(null);
    try {
      const res = await fetch(`http://localhost:4000/api/reports/bikes-used?from=${from}&to=${to}`);
      const data = await res.json();
      setReport(data);
    } catch (err) {
      setMessage('Error al obtener el reporte');
    }
    setLoading(false);
  };

  const handleIncome = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setIncome(null);
    setCo2(null);
    try {
      const res = await fetch(`http://localhost:4000/api/reports/income?from=${from}&to=${to}`);
      const data = await res.json();
      setIncome(data);
    } catch (err) {
      setMessage('Error al obtener el reporte de ingresos');
    }
    setLoading(false);
  };

  const handleCO2 = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setCo2(null);
    setReport(null);
    setIncome(null);
    try {
      const res = await fetch(`http://localhost:4000/api/reports/co2?from=${from}&to=${to}`);
      const data = await res.json();
      setCo2(data);
    } catch (err) {
      setMessage('Error al obtener el reporte de CO₂');
    }
    setLoading(false);
  };

  return (
    <div className="container py-5">
        <h2>Reportes</h2>
        <form className="row g-3 mb-4">
          <div className="col-md-4">
            <label className="form-label">Desde</label>
            <input type="date" className="form-control" value={from} onChange={e => setFrom(e.target.value)} required />
          </div>
          <div className="col-md-4">
            <label className="form-label">Hasta</label>
            <input type="date" className="form-control" value={to} onChange={e => setTo(e.target.value)} required />
          </div>
          <div className="col-md-2 d-flex align-items-end">
            <button className="btn btn-primary w-100" onClick={handleBikesUsed} disabled={loading}>Bicicletas usadas</button>
          </div>
          <div className="col-md-2 d-flex align-items-end">
            <button className="btn btn-success w-100" onClick={handleIncome} disabled={loading}>Ingresos</button>
          </div>
          <div className="col-md-2 d-flex align-items-end">
            <button className="btn btn-info w-100" onClick={handleCO2} disabled={loading}>CO₂ reducido</button>
          </div>
        </form>
        {loading && <div className="alert alert-info">Cargando...</div>}
        {message && <div className="alert alert-danger">{message}</div>}
        {report && (
          <div className="table-responsive mt-4">
            <h5>Bicicletas usadas por periodo</h5>
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Bicicleta</th>
                  <th>Veces usada</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(report).map(([code, count]) => (
                  <tr key={code}>
                    <td>{code}</td>
                    <td>{count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {income && (
          <div className="alert alert-success mt-4">
            <h5>Ingresos por membresías</h5>
            <p>Total: <strong>Q{income.total}</strong> ({income.count} membresías pagadas)</p>
          </div>
        )}
        {co2 && (
          <div className="alert alert-info mt-4">
            <h5>CO₂ reducido por el proyecto</h5>
            <p>Usos: <strong>{co2.usos}</strong> | Km recorridos (estimados): <strong>{co2.km}</strong> | CO₂ evitado: <strong>{co2.co2.toFixed(2)} kg</strong></p>
          </div>
        )}
      </div>
    );
}
  