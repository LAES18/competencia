import { DataTypes } from 'sequelize';
import sequelize from './index.js';
import User from './user.model.js';

const Membership = sequelize.define('Membership', {
  type: { type: DataTypes.ENUM('mensual', 'anual'), allowNull: false },
  price: { type: DataTypes.FLOAT, allowNull: false },
  startDate: { type: DataTypes.DATE, allowNull: false },
  endDate: { type: DataTypes.DATE, allowNull: false },
  status: { type: DataTypes.ENUM('activa', 'expirada'), defaultValue: 'activa' }
});

User.hasMany(Membership);
Membership.belongsTo(User);

export default Membership;
