import { DataTypes } from 'sequelize';
import sequelize from './index.js';
import User from './user.model.js';

const UserPoint = sequelize.define('UserPoint', {
  points: { type: DataTypes.INTEGER, defaultValue: 0 },
});

User.hasOne(UserPoint);
UserPoint.belongsTo(User);

export default UserPoint;