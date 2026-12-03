import { Router } from 'express';
import { Blog } from '../models/blog.js';
import { fn, col } from 'sequelize';

const authorsRouter = Router();

authorsRouter.get('/', async (req, res) => {
  const authors = await Blog.findAll({
    attributes: [
      'author',
      [fn('COUNT', col('id')), 'blogs'],
      [fn('SUM', col('likes')), 'likes']
    ],
    group: ['author'],
    order: [['likes', 'DESC']]
  });
  return res.json(authors);
});

export default authorsRouter;
