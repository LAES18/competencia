import { useEffect, useState } from 'react';

export default function StationsCatalog() {
  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:4000/api/stations')
      .then(res => res.json())
      .then(data => {
        setStations(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container py-5">
      <h2>Catálogo de Estaciones</h2>
      {loading ? (
        <div className="alert alert-info">Cargando...</div>
      ) : stations.length === 0 ? (
        <div className="alert alert-warning">No hay estaciones registradas.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Tipo</th>
                <th>Ubicación</th>
                <th>Latitud</th>
                <th>Longitud</th>
              </tr>
            </thead>
            <tbody>
              {stations.map(station => (
                <tr key={station.id}>
                  <td>{station.name}</td>
                  <td><span className="badge bg-info">{station.type}</span></td>
                  <td>{station.location}</td>
                  <td>{station.lat}</td>
                  <td>{station.lng}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}