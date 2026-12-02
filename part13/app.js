import express from 'express';
import { sequelize } from './utils/db.js';
import blogsRouter from './controllers/blogs.js';
import { errorHandler } from './utils/middlewares.js';

const app = express();

try {
  await sequelize.authenticate();
  console.log('Connected to the database.');
} catch (err) {
  console.error('Connection failed:', err);
  process.exit(1);
}

app.use(express.json());
app.get('/healthcheck', (_, res) => {
  res.send('Healthy');
});
app.use('/api/blogs', blogsRouter);
app.use(errorHandler);

export default app;
