import { DataTypes } from 'sequelize';
import sequelize from './index.js';
import User from './user.model.js';
import Bike from './bike.model.js';

const BikeUsage = sequelize.define('BikeUsage', {
  startTime: { type: DataTypes.DATE, allowNull: false },
  endTime: { type: DataTypes.DATE, allowNull: false }
});

User.hasMany(BikeUsage);
BikeUsage.belongsTo(User);
Bike.hasMany(BikeUsage);
BikeUsage.belongsTo(Bike);

export default BikeUsage;
