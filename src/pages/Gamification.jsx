import { useEffect, useState } from 'react';

export default function Gamification() {
  const [ranking, setRanking] = useState([]);
  const [userPoints, setUserPoints] = useState(0);
  const [rewards, setRewards] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    // Simulación: ranking y puntos
    setRanking([
      { name: 'Ana', points: 120 },
      { name: 'Luis', points: 100 },
      { name: 'Tú', points: 90 },
      { name: 'Carlos', points: 80 },
    ]);
    setUserPoints(90);
    setRewards([
      { name: 'Descuento 10%', required: 50, claimed: true },
      { name: 'Camiseta EcoBici', required: 100, claimed: false },
      { name: 'Membresía gratis', required: 200, claimed: false },
    ]);
  }, []);

  return (
    <div className="container py-5">
      <h2>Gamificación</h2>
      <div className="row g-4">
        <div className="col-md-6">
          <div className="card p-3">
            <h5 className="mb-3">Tus puntos verdes</h5>
            <div className="display-4 fw-bold text-success">{userPoints}</div>
            <ul className="list-group mt-3">
              {rewards.map(r => (
                <li key={r.name} className="list-group-item d-flex justify-content-between align-items-center">
                  <span>{r.name} <span className="badge bg-info ms-2">{r.required} pts</span></span>
                  {userPoints >= r.required ? (
                    r.claimed ? <span className="badge bg-success">Reclamado</span> : <button className="btn btn-sm btn-outline-success">Reclamar</button>
                  ) : <span className="badge bg-secondary">Pendiente</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card p-3">
            <h5 className="mb-3">Ranking de usuarios</h5>
            <ol className="list-group list-group-numbered">
              {ranking.map((u, i) => (
                <li key={u.name} className={`list-group-item${u.name === 'Tú' ? ' list-group-item-success' : ''}`}>
                  {u.name} <span className="badge bg-success ms-2">{u.points} pts</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}