import { Router } from 'express';
import { User } from '../models/index.js';
import { Blog } from '../models/index.js';

const usersRouter = Router();

usersRouter.get('/', async (req, res) => {
  const users = await User.findAll({
    include: {
      model: Blog
    }
  });
  res.json(users);
});

usersRouter.post('/', async (req, res) => {
  const user = await User.create(req.body);
  res.json(user);
});

usersRouter.get('/:id', async (req, res) => {
  const throughWhere = {};
  if (req.query.read === 'true') {
    throughWhere.read = true;
  } else if (req.query.read === 'false') {
    throughWhere.read = false;
  }
  const user = await User.findByPk(req.params.id, {
    include: {
      model: Blog,
      as: 'readings',
      attributes: {
        exclude: ['createdAt', 'updatedAt', 'userId']
      },
      through: {
        attributes: {
          exclude: ['userId', 'blogId']
        },
        where: throughWhere
      }
    }
  });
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
