import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Register() {
  const [form, setForm] = useState({
    name: '',
    lastname: '',
    email: '',
    password: '',
    dpi: '',
    birthdate: '',
    phone: '',
    photo: '',
  });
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
      const res = await fetch('http://localhost:4000/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('¡Registro exitoso! Ahora puedes iniciar sesión.');
        setForm({ name: '', lastname: '', email: '', password: '', dpi: '', birthdate: '', phone: '', photo: '' });
        setTimeout(() => navigate('/login'), 1200);
      } else {
        setMessage(data.message || 'Error en el registro');
      }
    } catch (err) {
      setMessage('Error de conexión');
    }
    setLoading(false);
  };

  return (
    <section className="bg-light p-3 p-md-4 p-xl-5 min-vh-100 d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-xxl-7">
            <div className="card border-light-subtle shadow-sm">
              <div className="row g-0">
                <div className="col-12 d-flex align-items-center justify-content-center mx-auto">
                  <div className="col-12 col-lg-11 col-xl-10">
                    <div className="card-body p-3 p-md-4 p-xl-5">
                      <div className="mb-5 text-center">
                        <img src="/src/assets/react.svg" alt="EcoBici Logo" width="80" height="80" />
                        <h4 className="mt-3">¡Crea tu cuenta EcoBici!</h4>
                        <p className="text-secondary">Completa el formulario para registrarte</p>
                      </div>
                      <form onSubmit={handleSubmit} autoComplete="off">
                        <div className="row gy-3 overflow-hidden">
                          <div className="col-12 col-md-6">
                            <div className="form-floating mb-3">
                              <input type="text" className="form-control" name="name" id="name" placeholder="Nombre" value={form.name} onChange={handleChange} required />
                              <label htmlFor="name" className="form-label">Nombre</label>
                            </div>
                          </div>
                          <div className="col-12 col-md-6">
                            <div className="form-floating mb-3">
                              <input type="text" className="form-control" name="lastname" id="lastname" placeholder="Apellido" value={form.lastname} onChange={handleChange} required />
                              <label htmlFor="lastname" className="form-label">Apellido</label>
                            </div>
                          </div>
                          <div className="col-12 col-md-6">
                            <div className="form-floating mb-3">
                              <input type="email" className="form-control" name="email" id="email" placeholder="name@example.com" value={form.email} onChange={handleChange} required />
                              <label htmlFor="email" className="form-label">Email</label>
                            </div>
                          </div>
                          <div className="col-12 col-md-6">
                            <div className="form-floating mb-3">
                              <input type="password" className="form-control" name="password" id="password" placeholder="Contraseña" value={form.password} onChange={handleChange} required />
                              <label htmlFor="password" className="form-label">Contraseña</label>
                            </div>
                          </div>
                          <div className="col-12 col-md-6">
                            <div className="form-floating mb-3">
                              <input type="text" className="form-control" name="dpi" id="dpi" placeholder="DPI" value={form.dpi} onChange={handleChange} />
                              <label htmlFor="dpi" className="form-label">DPI</label>
                            </div>
                          </div>
                          <div className="col-12 col-md-6">
                            <div className="form-floating mb-3">
                              <input type="date" className="form-control" name="birthdate" id="birthdate" placeholder="Fecha de nacimiento" value={form.birthdate} onChange={handleChange} />
                              <label htmlFor="birthdate" className="form-label">Fecha de nacimiento</label>
                            </div>
                          </div>
                          <div className="col-12 col-md-6">
                            <div className="form-floating mb-3">
                              <input type="text" className="form-control" name="phone" id="phone" placeholder="Teléfono" value={form.phone} onChange={handleChange} />
                              <label htmlFor="phone" className="form-label">Teléfono</label>
                            </div>
                          </div>
                          <div className="col-12 col-md-6">
                            <div className="form-floating mb-3">
                              <input type="text" className="form-control" name="photo" id="photo" placeholder="Foto (URL)" value={form.photo} onChange={handleChange} />
                              <label htmlFor="photo" className="form-label">Foto (URL)</label>
                            </div>
                          </div>
                          <div className="col-12">
                            <div className="d-grid">
                              <button className="btn btn-dark btn-lg" type="submit" disabled={loading}>
                                {loading ? 'Registrando...' : 'Registrarse'}
                              </button>
                            </div>
                          </div>
                        </div>
                        <div className="alert alert-info mt-3">
                          El primer usuario registrado será administrador automáticamente. Los siguientes serán usuarios normales.
                        </div>
                        {message && <div className={`alert mt-3 ${message.includes('exitoso') ? 'alert-success' : 'alert-danger'}`}>{message}</div>}
                      </form>
                      <div className="row">
                        <div className="col-12">
                          <div className="d-flex gap-2 gap-md-4 flex-column flex-md-row justify-content-md-center mt-5">
                            <Link to="/login" className="link-secondary text-decoration-none">¿Ya tienes cuenta? Inicia sesión</Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}