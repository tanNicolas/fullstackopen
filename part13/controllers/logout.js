import { Session } from '../models/session.js';
import { User } from '../models/user.js';
import { Router } from 'express';
import { tokenExtractor } from '../utils/middlewares.js';

const logoutRouter = Router();

logoutRouter.delete('/', tokenExtractor, async (req, res) => {
  const user = await User.findByPk(req.decodedToken.id);
  const session = await Session.findOne({ user_id: user.id });
  await session.destroy();
  return res.status(200).end();
});

export default logoutRouter;
