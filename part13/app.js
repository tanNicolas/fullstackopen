import express from 'express';
import { sequelize, runMigrations } from './utils/db.js';
import blogsRouter from './controllers/blogs.js';
import usersRouter from './controllers/users.js';
import authorsRouter from './controllers/authors.js';
import { errorHandler } from './utils/middlewares.js';
import loginRouter from './controllers/login.js';
import { User } from './models/user.js';
import { Blog } from './models/blog.js';
import readingListsRouter from './controllers/readinglists.js';
import logoutRouter from './controllers/logout.js';
import { ReadingList } from './models/readingList.js';
import { Session } from './models/session.js';

const app = express();

try {
  await sequelize.authenticate();
  console.log('Connected to the database.');
  // await syncModels();
  await runMigrations();
} catch (err) {
  console.error('Connection failed:', err);
  process.exit(1);
}

app.use(express.json());
app.get('/', (_, res) => {
  return res.status(200).end();
});
app.use('/api/reset', async (req, res) => {
  await ReadingList.truncate({ cascade: true, restartIdentity: true });
  await Blog.truncate({ cascade: true, restartIdentity: true });
  await User.truncate({ cascade: true, restartIdentity: true });
  await Session.truncate();
  return res.status(200).end();
});
app.use('/api/blogs', blogsRouter);
app.use('/api/users', usersRouter);
app.use('/api/login', loginRouter);
app.use('/api/authors', authorsRouter);
app.use('/api/readinglists', readingListsRouter);
app.use('/api/logout', logoutRouter);
app.use(errorHandler);

export default app;
