import express from 'express';
import { sequelize } from './utils/db.js';

const app = express();

try {
  await sequelize.authenticate();
  console.log('Connected to the database.');
} catch (err) {
  console.error('Connection failed:', err);
  throw err;
}

app.use(express.json());
app.get('/healthcheck', (_, res) => {
  res.send('Healthy');
});

export default app;
