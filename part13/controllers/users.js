import { Router } from 'express';
import { User } from '../models/index.js';

const usersRouter = Router();

usersRouter.get('/', async (req, res) => {
  const users = await User.findAll();
  res.json(users);
});

usersRouter.post('/', async (req, res) => {
  // try {
    const user = await User.create(req.body);
    res.json(user);
  // } catch (error) {
  //   return res.status(400).json({ error });
  // }
});

usersRouter.get('/:id', async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (user) {
    res.json(user);
  } else {
    res.status(404).end();
  }
});

usersRouter.put('/:username', async (req, res) => {
  const user = await User.findOne({ username: req.params.username });
  if (!user) {
    return res.status(404).end();
  }
  if (!req.body.name) {
    throw new Error('No name provided');
  }
  user.name = req.body.name;
  const updatedUser = await user.save();
  return res.json(updatedUser);
});

export default usersRouter;
