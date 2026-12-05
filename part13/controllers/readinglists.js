import { Router } from 'express';
import { Blog } from '../models/blog.js';
import { User } from '../models/user.js';
import { ReadingList } from '../models/readingList.js';

const readingListsRouter = Router();

readingListsRouter.post('/', async (req, res) => {
  const blog = await Blog.findByPk(req.body.blogId);
  if (!blog) return res.status(422).json({ error: 'Blog does not exist' });
  const user = await User.findByPk(req.body.userId);
  if (!user) return res.status(422).json({ error: 'User does not exist' });
  const inReadingList = await ReadingList.findOne({
    blogId: req.body.blogId,
    userId: req.body.userId
  });
  if (inReadingList) {
    return res.status(422).json({ error: 'Already in reading list' });
  }
  const createdReading = await ReadingList.create({
    userId: user.id,
    blogId: blog.id
  });
  return res.json(createdReading);
});

export default readingListsRouter;
