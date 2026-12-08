import { Router } from 'express';
import { Blog } from '../models/blog.js';
import { User } from '../models/user.js';
import { ReadingList } from '../models/readingList.js';
import { tokenExtractor } from '../utils/middlewares.js';

const readingListsRouter = Router();

readingListsRouter.post('/', async (req, res) => {
  const { blogId, userId } = req.body ?? {};
  if (!blogId || !userId) {
    return res.status(400).json({ error: 'blogId and userId are both needed' });
  }
  const blog = await Blog.findByPk(req.body.blogId);
  if (!blog) return res.status(404).json({ error: 'Blog does not exist' });
  const user = await User.findByPk(req.body.userId);
  if (!user) return res.status(404).json({ error: 'User does not exist' });
  const inReadingList = await ReadingList.findOne({
    where: {
      blogId: req.body.blogId,
      userId: req.body.userId
    }
  });
  if (inReadingList) {
    return res.status(400).json({ error: 'Already in reading list' });
  }
  const createdReading = await ReadingList.create({
    userId: user.id,
    blogId: blog.id
  });
  return res.json(createdReading);
});

readingListsRouter.put('/:id', tokenExtractor, async (req, res) => {
  const user = await User.findByPk(req.decodedToken.id);
  const reading = await ReadingList.findByPk(req.params.id);
  if (!reading)
    return res.status(404).json({ error: 'Reading does not exist' });
  if (reading.userId !== user.id) {
    return res.status(401).json({ error: 'Reading not in users list' });
  }
  reading.read = req.body.read;
  const updatedReading = await reading.save();
  return res.json(updatedReading);
});

export default readingListsRouter;
