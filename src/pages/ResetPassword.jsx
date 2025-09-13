import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ResetPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      // Aquí deberías conectar con tu backend para enviar el email de recuperación
      // Simulación de éxito
      setTimeout(() => {
        setMessage('Si el correo existe, recibirás instrucciones para cambiar tu contraseña.');
        setLoading(false);
        setTimeout(() => navigate('/login'), 2000);
      }, 1200);
    } catch (err) {
      setMessage('Error al intentar cambiar la contraseña.');
      setLoading(false);
    }
  };

  return (
    <section className="bg-light p-3 p-md-4 p-xl-5 min-vh-100 d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="card border-light-subtle shadow-sm">
              <div className="card-body p-4">
                <h4 className="mb-4 text-center">Cambiar contraseña</h4>
                <form onSubmit={handleSubmit} autoComplete="off">
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">Correo electrónico</label>
                    <input type="email" className="form-control" id="email" value={email} onChange={e => setEmail(e.target.value)} required />
                  </div>
                  <div className="d-grid">
                    <button className="btn btn-dark" type="submit" disabled={loading}>
                      {loading ? 'Enviando...' : 'Enviar instrucciones'}
                    </button>
                  </div>
                  {message && <div className="alert alert-info mt-3">{message}</div>}
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
