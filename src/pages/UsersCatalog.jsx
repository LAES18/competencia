
import { useEffect, useState } from 'react';

export default function UsersCatalog() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: '', lastname: '', email: '', password: '', dpi: '', birthdate: '', phone: '', photo: '', role: 'user' });
  const [message, setMessage] = useState('');
  const role = localStorage.getItem('role');
  const token = localStorage.getItem('token');

  const fetchUsers = () => {
    setLoading(true);
    fetch('http://localhost:4000/api/users', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (role === 'admin') fetchUsers();
  }, [role]);

  const handleDelete = async (id) => {
    if (!window.confirm('¿Eliminar este usuario?')) return;
    const res = await fetch(`http://localhost:4000/api/users/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    if (res.ok) fetchUsers();
  };

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async e => {
    e.preventDefault();
    setMessage('');
    const res = await fetch('http://localhost:4000/api/users/admin-create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (res.ok) {
      setMessage('Usuario creado');
      setForm({ name: '', lastname: '', email: '', password: '', dpi: '', birthdate: '', phone: '', photo: '', role: 'user' });
      fetchUsers();
    } else {
      setMessage(data.message || 'Error');
    }
  };

  if (role !== 'admin') {
    return <div className="container py-5"><div className="alert alert-danger">Acceso solo para administradores</div></div>;
  }

  return (
    <div className="container py-5">
      <h2>Catálogo de Usuarios</h2>
  <form className="row g-2 mb-4" onSubmit={handleSubmit}>
        <div className="col-md-2"><input className="form-control" name="name" placeholder="Nombre" value={form.name} onChange={handleChange} required /></div>
        <div className="col-md-2"><input className="form-control" name="lastname" placeholder="Apellido" value={form.lastname} onChange={handleChange} required /></div>
        <div className="col-md-2"><input className="form-control" name="email" placeholder="Email" value={form.email} onChange={handleChange} required /></div>
        <div className="col-md-2"><input className="form-control" name="password" placeholder="Contraseña" value={form.password} onChange={handleChange} required /></div>
        <div className="col-md-2"><input className="form-control" name="dpi" placeholder="DPI" value={form.dpi} onChange={handleChange} /></div>
        <div className="col-md-2"><input className="form-control" name="birthdate" type="date" value={form.birthdate} onChange={handleChange} /></div>
        <div className="col-md-2"><input className="form-control" name="phone" placeholder="Teléfono" value={form.phone} onChange={handleChange} /></div>
        <div className="col-md-2"><input className="form-control" name="photo" placeholder="URL Foto" value={form.photo} onChange={handleChange} /></div>
        <div className="col-md-2">
          <select className="form-select" name="role" value={form.role} onChange={handleChange}>
            <option value="user">Usuario</option>
            <option value="admin">Administrador</option>
          </select>
        </div>
        <div className="col-md-2"><button className="btn btn-success w-100" type="submit">Agregar</button></div>
        {message && <div className="col-12"><div className="alert alert-info py-1 my-1">{message}</div></div>}
      </form>
      {loading ? (
        <div className="alert alert-info">Cargando...</div>
      ) : users.length === 0 ? (
        <div className="alert alert-warning">No hay usuarios registrados.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Foto</th>
                <th>DPI</th>
                <th>Nombre</th>
                <th>Apellido</th>
                <th>Fecha Nacimiento</th>
                <th>Email</th>
                <th>Teléfono</th>
                <th>Rol</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td>{u.photo ? <img src={u.photo} alt="foto" style={{ width: 40, height: 40, borderRadius: '50%' }} /> : <span className="text-muted">Sin foto</span>}</td>
                  <td>{u.dpi || '-'}</td>
                  <td>{u.name}</td>
                  <td>{u.lastname}</td>
                  <td>{u.birthdate ? new Date(u.birthdate).toLocaleDateString() : '-'}</td>
                  <td>{u.email}</td>
                  <td>{u.phone || '-'}</td>
                  <td>{u.role}</td>
                  <td>{u.role !== 'admin' && <button className="btn btn-danger btn-sm" onClick={() => handleDelete(u.id)}>Eliminar</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}