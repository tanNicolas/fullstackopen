import express from 'express';
import { sequelize } from './utils/db.js';
import blogsRouter from './controllers/blogs.js';
import { Blog } from './models/blog.js';

const app = express();

try {
  await sequelize.authenticate();
  console.log('Connected to the database.');
  Blog.sync();
} catch (err) {
  console.error('Connection failed:', err);
  throw err;
}

app.use(express.json());
app.get('/healthcheck', (_, res) => {
  res.send('Healthy');
});
app.use('/api/blogs', blogsRouter);

export default app;
