import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const res = await fetch('http://localhost:4000/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (res.ok) {
        let role = '';
        try {
          const payload = JSON.parse(atob(data.token.split('.')[1]));
          role = payload.role;
          localStorage.setItem('role', role);
        } catch {}
        setMessage(`¡Login exitoso! Rol: ${role === 'admin' ? 'Administrador' : 'Usuario'}`);
        localStorage.setItem('token', data.token);
  // Redirección inteligente: si viene de /membership, ir a membresía tras login
  const from = (location.state && location.state.from) || '/';
  setTimeout(() => navigate(from), 1200);
      } else {
        setMessage(data.message || 'Error al iniciar sesión');
      }
    } catch (err) {
      setMessage('Error de conexión');
    }
    setLoading(false);
  };

  return (
  <div className="d-flex align-items-center justify-content-center min-vh-100">
      <div className="card shadow border-0 p-4" style={{ width: 370, maxWidth: '90vw', minHeight: 420, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div className="text-center mb-4">
          <img src="/src/assets/react.svg" alt="EcoBici Logo" width="80" height="80" />
          <h4 className="mt-3">¡Bienvenido a EcoBici!</h4>
          <p className="text-secondary mb-0">Por favor inicia sesión para continuar</p>
        </div>
        <form onSubmit={handleSubmit} autoComplete="off">
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Correo electrónico</label>
            <input type="email" className="form-control" name="email" id="email" placeholder="nombre@ejemplo.com" value={form.email} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">Contraseña</label>
            <input type="password" className="form-control" name="password" id="password" placeholder="Contraseña" value={form.password} onChange={handleChange} required />
          </div>
          <div className="d-grid mb-3">
            <button className="btn btn-eco btn-lg" type="submit" disabled={loading}>
              {loading ? 'Ingresando...' : 'Iniciar sesión'}
            </button>
          </div>
          {message && <div className={`alert mt-3 ${message.includes('exitoso') ? 'alert-success' : 'alert-danger'}`}>{message}</div>}
        </form>
        <div className="d-flex flex-column flex-md-row justify-content-center gap-2 mt-4">
          <Link to="/register" className="link-secondary text-decoration-none">Crear nuevo usuario</Link>
          <Link to="/reset-password" className="link-secondary text-decoration-none">Cambiar contraseña</Link>
        </div>
        <div className="alert alert-success mt-4 text-center">
          ¿Aún no tienes membresía activa? <Link to="/membership" className="fw-bold text-success">Paga o activa tu membresía aquí</Link> para disfrutar de EcoBici.
        </div>
      </div>
    </div>
  );
}