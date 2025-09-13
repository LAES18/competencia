import { MapContainer, TileLayer, Marker, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function MapView({ stations, route }) {
  // Asume que cada estación tiene lat y lng
  const routePositions = route.map(s => [s.lat, s.lng]);
  return (
    <MapContainer center={routePositions[0] || [15.727, -88.594]} zoom={14} style={{ height: 350, width: '100%' }} scrollWheelZoom={true}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {stations.map((s, i) => (
        <Marker key={s.id} position={[s.lat, s.lng]} />
      ))}
      {route.length > 1 && <Polyline positions={routePositions} color="blue" />}
    </MapContainer>
  );
}
