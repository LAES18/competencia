import sequelize from './models/index.js';
import User from './models/user.model.js';
import Station from './models/station.model.js';
import Bike from './models/bike.model.js';
import bcrypt from 'bcryptjs';

async function seed() {
  await sequelize.sync({ alter: true });

  // Usuarios demo
  const password = await bcrypt.hash('admin123', 10);
  await User.findOrCreate({ where: { email: 'admin@ecobici.com' }, defaults: {
    name: 'Admin', lastname: 'EcoBici', email: 'admin@ecobici.com', password, role: 'admin', dpi: '1234567890101', birthdate: '1990-01-01', phone: '55555555', photo: ''
  }});

  // Estaciones demo
  const estaciones = [
    { name: 'Parque Central', type: 'seleccion', location: 'Centro de la ciudad', lat: 15.727, lng: -88.594 },
    { name: 'Estación Puerto', type: 'carga', location: 'Puerto Barrios', lat: 15.719, lng: -88.601 },
    { name: 'Zona 3', type: 'descanso', location: 'Zona 3', lat: 15.730, lng: -88.590 }
  ];
  for (const est of estaciones) {
    await Station.findOrCreate({ where: { name: est.name }, defaults: est });
  }

  // Bicicletas demo
  const bikes = [
    { code: 'BICI-001', type: 'tradicional', status: 'disponible', StationId: 1 },
    { code: 'BICI-002', type: 'electrica', status: 'disponible', StationId: 2 },
    { code: 'BICI-003', type: 'tradicional', status: 'mantenimiento', StationId: 3 }
  ];
  for (const bike of bikes) {
    await Bike.findOrCreate({ where: { code: bike.code }, defaults: bike });
  }

  console.log('Datos de ejemplo insertados correctamente.');
  process.exit();
}

seed();
