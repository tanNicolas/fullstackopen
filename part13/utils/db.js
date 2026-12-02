import 'dotenv/config';
import { Sequelize } from 'sequelize';
import { DATABASE_URL } from './config.js';

export const sequelize = new Sequelize(DATABASE_URL, {
  dialectOptions: {
    ssl: false
  }
});
