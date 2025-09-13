import { DataTypes } from 'sequelize';
import sequelize from './index.js';

const Reward = sequelize.define('Reward', {
  name: { type: DataTypes.STRING, allowNull: false },
  required: { type: DataTypes.INTEGER, allowNull: false },
  description: { type: DataTypes.STRING },
});

export default Reward;