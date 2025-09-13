import { useEffect, useState } from 'react';
import MapView from '../components/MapView';
import RequireMembership from '../components/RequireMembership';

export default function RoutesPage() {
  const [stations, setStations] = useState([]);
  const [route, setRoute] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('http://localhost:4000/api/stations')
      .then(res => res.json())
      .then(setStations);
  }, []);

  const handleAddStation = (station) => {
    if (!route.find(s => s.id === station.id)) {
      setRoute([...route, station]);
    }
  };

  const handleRemoveStation = (id) => {
    setRoute(route.filter(s => s.id !== id));
  };

  const handleSaveRoute = () => {
    if (route.length < 2) {
      setMessage('Selecciona al menos dos estaciones para crear una ruta.');
      return;
    }
    setMessage('¡Ruta personalizada guardada! (simulado)');
  };

  return (
    <RequireMembership>
      <div className="container py-5">
        <h2>Rutas Personalizadas</h2>
        <div className="row">
          <div className="col-md-6">
            <h5>Estaciones disponibles</h5>
            <ul className="list-group mb-3">
              {stations.map(station => (
                <li key={station.id} className="list-group-item d-flex justify-content-between align-items-center">
                  <span>
                    <strong>{station.name}</strong> <span className="badge bg-secondary ms-2">{station.type}</span>
                  </span>
                  <button className="btn btn-outline-success btn-sm" onClick={() => handleAddStation(station)} disabled={!!route.find(s => s.id === station.id)}>
                    Añadir
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-md-6">
            <h5>Tu ruta</h5>
            <ol className="list-group list-group-numbered mb-3">
              {route.map(station => (
                <li key={station.id} className="list-group-item d-flex justify-content-between align-items-center">
                  <span>{station.name}</span>
                  <button className="btn btn-outline-danger btn-sm" onClick={() => handleRemoveStation(station.id)}>Quitar</button>
                </li>
              ))}
            </ol>
            <button className="btn btn-primary w-100" onClick={handleSaveRoute}>Guardar Ruta</button>
            {message && <div className="alert alert-info mt-3">{message}</div>}
          </div>
        </div>
        <div className="mt-4">
          <h5>Simulación de mapa</h5>
          <div className="bg-light border rounded p-3" style={{ minHeight: 120 }}>
            <h5>Mapa de tu ruta</h5>
            <div className="mb-3">
              <MapView stations={route} route={route} />
            </div>
            {route.length > 1 ? (
              <div className="alert alert-info">
                <span className="fw-bold">Ruta:</span> {route.map(s => s.name).join(' → ')}
              </div>
            ) : (
              <span className="text-muted">Agrega estaciones para ver la ruta en el mapa.</span>
            )}
          </div>
        </div>
      </div>
    </RequireMembership>
  );
}