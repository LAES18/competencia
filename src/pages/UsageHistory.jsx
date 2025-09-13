import { useEffect, useState } from 'react';

export default function UsageHistory() {
  const [usages, setUsages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:4000/api/bikeusages')
      .then(res => res.json())
      .then(data => {
        setUsages(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container py-5">
      <h2>Histórico de Uso de Bicicleta</h2>
      {loading ? (
        <div className="alert alert-info">Cargando...</div>
      ) : usages.length === 0 ? (
        <div className="alert alert-warning">No hay registros de uso.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Usuario</th>
                <th>Bicicleta</th>
                <th>Tipo</th>
                <th>Inicio</th>
                <th>Fin</th>
              </tr>
            </thead>
            <tbody>
              {usages.map(u => (
                <tr key={u.id}>
                  <td>{u.User ? `${u.User.name} ${u.User.lastname}` : '-'}</td>
                  <td>{u.Bike ? u.Bike.code : '-'}</td>
                  <td>{u.Bike ? u.Bike.type : '-'}</td>
                  <td>{new Date(u.startTime).toLocaleString()}</td>
                  <td>{new Date(u.endTime).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}