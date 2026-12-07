import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../utils/db.js';

export class Session extends Model {}
Session.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'users', key: 'id' }
    },
    token: {
      type: DataTypes.TEXT,
      allowNull: false
    },
  },
  {
    sequelize,
    underscored: true,
    timestamps: true,
    modelName: 'session'
  }
)