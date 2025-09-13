import { useEffect, useState } from 'react';
import RequireMembership from '../components/RequireMembership';

export default function Stations() {
  const [stations, setStations] = useState([]);
  const [bikes, setBikes] = useState([]);
  const [selectedStation, setSelectedStation] = useState(null);

  useEffect(() => {
    fetch('http://localhost:4000/api/stations')
      .then(res => res.json())
      .then(setStations);
  }, []);

  const handleStationClick = (station) => {
    setSelectedStation(station);
    fetch(`http://localhost:4000/api/bikes?stationId=${station.id}`)
      .then(res => res.json())
      .then(setBikes);
  };

  return (
    <RequireMembership>
      <div className="container py-5">
        <h2>Estaciones</h2>
        <div className="row">
          <div className="col-md-6">
            <ul className="list-group">
              {stations.map(station => (
                <li key={station.id} className={`list-group-item${selectedStation && selectedStation.id === station.id ? ' active' : ''}`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleStationClick(station)}>
                  <strong>{station.name}</strong> <span className="badge bg-secondary ms-2">{station.type}</span>
                  <br /><small>{station.location}</small>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-md-6">
            {selectedStation ? (
              <div>
                <h5>Bicicletas disponibles en {selectedStation.name}</h5>
                <ul className="list-group">
                  {bikes.length === 0 && <li className="list-group-item">No hay bicicletas disponibles.</li>}
                  {bikes.map(bike => (
                    <li key={bike.id} className="list-group-item">
                      <span className="badge bg-info me-2">{bike.type}</span>
                      Código: {bike.code} <span className={`badge ms-2 ${bike.status === 'disponible' ? 'bg-success' : 'bg-warning'}`}>{bike.status}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="alert alert-info">Selecciona una estación para ver sus bicicletas.</div>
            )}
          </div>
        </div>
      </div>
    </RequireMembership>
  );
}