import { DataTypes } from 'sequelize';
import sequelize from './index.js';

const Station = sequelize.define('Station', {
  name: { type: DataTypes.STRING, allowNull: false },
  type: { type: DataTypes.ENUM('carga', 'descanso', 'seleccion'), allowNull: false },
  location: { type: DataTypes.STRING, allowNull: false },
  lat: { type: DataTypes.FLOAT, allowNull: false },
  lng: { type: DataTypes.FLOAT, allowNull: false }
});

export default Station;
