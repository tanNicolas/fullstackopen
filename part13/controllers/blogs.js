import { Router } from 'express';
import { Blog } from '../models/blog.js';

const blogsRouter = Router();

blogsRouter.get('/', async (req, res) => {
  const blogs = await Blog.findAll();
  res.json(blogs);
});

blogsRouter.post('/', async (req, res) => {
  try {
    const createdBlog = await Blog.create({ ...req.body });
    return res.json(createdBlog);
  } catch (error) {
    return res.status(400).json({ error });
  }
});

blogsRouter.delete('/:id', async (req, res) => {
  const blogToDelete = await Blog.findByPk(req.params.id);
  if (!blogToDelete) {
    return res.status(404).end();
  }
  await blogToDelete.destroy();
  return res.status(204).end();
});

export default blogsRouter;
