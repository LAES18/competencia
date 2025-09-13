import { useEffect, useState } from 'react';

export default function BikesCatalog() {
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:4000/api/bikes')
      .then(res => res.json())
      .then(data => {
        setBikes(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container py-5">
      <h2>Catálogo de Bicicletas</h2>
      {loading ? (
        <div className="alert alert-info">Cargando...</div>
      ) : bikes.length === 0 ? (
        <div className="alert alert-warning">No hay bicicletas registradas.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Código</th>
                <th>Tipo</th>
                <th>Estado</th>
                <th>Estación</th>
              </tr>
            </thead>
            <tbody>
              {bikes.map(bike => (
                <tr key={bike.id}>
                  <td>{bike.code}</td>
                  <td>{bike.type}</td>
                  <td><span className={`badge ${bike.status === 'disponible' ? 'bg-success' : bike.status === 'en_uso' ? 'bg-warning' : 'bg-danger'}`}>{bike.status}</span></td>
                  <td>{bike.Station ? bike.Station.name : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}