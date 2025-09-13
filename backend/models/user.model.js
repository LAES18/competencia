
import { DataTypes } from 'sequelize';
import sequelize from './index.js';

const User = sequelize.define('User', {
  name: { type: DataTypes.STRING, allowNull: false },
  lastname: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM('user', 'admin'), defaultValue: 'user' },
  dpi: { type: DataTypes.STRING },
  birthdate: { type: DataTypes.DATE },
  phone: { type: DataTypes.STRING },
  photo: { type: DataTypes.STRING }
}, {
  timestamps: true
});

export default User;
