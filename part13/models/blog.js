import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../utils/db.js';

const currentYear = new Date().getFullYear();

export class Blog extends Model {}
Blog.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    author: {
      type: DataTypes.TEXT
    },
    url: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    title: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    likes: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    year: {
      type: DataTypes.INTEGER,
      validate: {
        isInt: 'Year must be an integer',
        min: {
          args: [1991],
          msg: 'Year must 1991 or later'
        },
        max: {
          args: currentYear,
          msg: `Year must be ${currentYear} or earlier`
        }
      }
    }
  },
  {
    sequelize,
    underscored: true,
    timestamps: true,
    modelName: 'blog'
  }
);
