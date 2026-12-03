import express from 'express';
import { sequelize } from './utils/db.js';
import blogsRouter from './controllers/blogs.js';
import usersRouter from './controllers/users.js';
import authorsRouter from './controllers/authors.js';
import { errorHandler } from './utils/middlewares.js';
import loginRouter from './controllers/login.js';
import { syncModels } from './models/index.js';

const app = express();

try {
  await sequelize.authenticate();
  console.log('Connected to the database.');
  await syncModels();
} catch (err) {
  console.error('Connection failed:', err);
  process.exit(1);
}

app.use(express.json());
app.get('/healthcheck', (_, res) => {
  res.send('Healthy');
});
app.use('/api/blogs', blogsRouter);
app.use('/api/users', usersRouter);
app.use('/api/login', loginRouter);
app.use('/api/authors', authorsRouter);
app.use(errorHandler);

export default app;
