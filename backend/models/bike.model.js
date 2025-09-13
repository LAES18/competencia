import { DataTypes } from 'sequelize';
import sequelize from './index.js';
import Station from './station.model.js';

const Bike = sequelize.define('Bike', {
  code: { type: DataTypes.STRING, allowNull: false, unique: true },
  type: { type: DataTypes.ENUM('tradicional', 'electrica'), allowNull: false },
  status: { type: DataTypes.ENUM('disponible', 'en_uso', 'mantenimiento'), defaultValue: 'disponible' }
});

Station.hasMany(Bike);
Bike.belongsTo(Station);

export default Bike;
