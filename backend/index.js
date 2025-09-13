import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import sequelize from './models/index.js';
import userRoutes from './routes/user.routes.js';
import membershipRoutes from './routes/membership.routes.js';
import stationRoutes from './routes/station.routes.js';
import bikeRoutes from './routes/bike.routes.js';
import reportRoutes from './routes/report.routes.js';
import bikeUsageRoutes from './routes/bikeusage.routes.js';
import gamificationRoutes from './routes/gamification.routes.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/users', userRoutes);
app.use('/api/memberships', membershipRoutes);
app.use('/api/stations', stationRoutes);
app.use('/api/bikes', bikeRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/bikeusages', bikeUsageRoutes);
app.use('/api/gamification', gamificationRoutes);

sequelize.sync({ alter: true })
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log('Backend running on port', process.env.PORT);
      console.log('Tablas sincronizadas automáticamente con la base de datos MySQL.');
    });
  })
  .catch(err => console.error('DB connection error:', err));
