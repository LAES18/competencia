import { useState } from 'react';
import RequireMembership from '../components/RequireMembership';

export default function BikeType() {
  const [selected, setSelected] = useState('');
  const [message, setMessage] = useState('');

  const handleSelect = (type) => {
    setSelected(type);
    setMessage('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selected) {
      setMessage('Selecciona un tipo de bicicleta.');
      return;
    }
    setMessage(`¡Has seleccionado una bicicleta ${selected}!`);
  };

  return (
    <RequireMembership>
      <div className="container py-5">
        <h2>Selección de Tipo de Bicicleta</h2>
        <form className="row g-4 justify-content-center" onSubmit={handleSubmit}>
          <div className="col-md-5">
            <div className={`card h-100 ${selected === 'tradicional' ? 'border-success shadow' : ''}`} style={{ cursor: 'pointer' }} onClick={() => handleSelect('tradicional')}>
              <div className="card-body text-center">
                <span style={{ fontSize: 48 }}>🚲</span>
                <h5 className="card-title mt-3">Bicicleta Tradicional</h5>
                <p className="card-text">Ideal para recorridos urbanos y ejercicio físico.</p>
              </div>
            </div>
          </div>
          <div className="col-md-5">
            <div className={`card h-100 ${selected === 'electrica' ? 'border-success shadow' : ''}`} style={{ cursor: 'pointer' }} onClick={() => handleSelect('electrica')}>
              <div className="card-body text-center">
                <span style={{ fontSize: 48 }}>⚡🚲</span>
                <h5 className="card-title mt-3">Bicicleta Eléctrica</h5>
                <p className="card-text">Perfecta para trayectos largos o con pendientes.</p>
              </div>
            </div>
          </div>
          <div className="w-100"></div>
          <div className="col-8">
            <button className="btn btn-success w-100" type="submit">Seleccionar</button>
            {message && <div className="alert alert-info mt-3">{message}</div>}
          </div>
        </form>
      </div>
    </RequireMembership>
  );
}