import { Router } from 'express';
import { Blog } from '../models/blog.js';
import { tokenExtractor } from '../utils/middlewares.js';
import { User } from '../models/user.js';
import { Op } from 'sequelize';

const blogsRouter = Router();

blogsRouter.get('/', async (req, res) => {
  let where = {};
  if (req.query.search) {
    where = {
      [Op.or]: [
        { title: { [Op.iLike]: `${req.query.search}%` } },
        { author: { [Op.iLike]: `${req.query.search}%` } }
      ]
    };
  }
  const blogs = await Blog.findAll({
    include: {
      model: User
    },
    where,
    order: [['likes', 'DESC']]
  });
  res.json(blogs);
});

blogsRouter.post('/', tokenExtractor, async (req, res) => {
  const user = await User.findByPk(req.decodedToken.id);
  const createdBlog = await Blog.create({ ...req.body, userId: user.id });
  return res.json(createdBlog);
});

blogsRouter.delete('/:id', tokenExtractor, async (req, res) => {
  const user = await User.findByPk(req.decodedToken.id);
  const blogToDelete = await Blog.findByPk(req.params.id);
  if (!blogToDelete) {
    return res.status(404).end();
  }
  if (blogToDelete.userId != user.id) {
    return res.status(403).end();
  }
  await blogToDelete.destroy();
  return res.status(204).end();
});

blogsRouter.put('/:id', async (req, res) => {
  const blogToUpdate = await Blog.findByPk(req.params.id);
  if (!blogToUpdate) {
    return res.status(404).end();
  }
  if (!req.body.likes) {
    throw new Error('No likes provided');
  }
  blogToUpdate.likes = req.body.likes;
  const updatedBlog = await blogToUpdate.save();
  return res.json(updatedBlog);
});

export default blogsRouter;
