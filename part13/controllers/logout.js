import { Session } from '../models/session.js';
import { User } from '../models/user.js';
import { Router } from 'express';
import { tokenExtractor } from '../utils/middlewares.js';

const logoutRouter = Router();

logoutRouter.delete('/', tokenExtractor, async (req, res) => {
  const user = await User.findByPk(req.decodedToken.id);
  await Session.destroy({ where: { user_id: user.id } });
  return res.status(204).end();
});

export default logoutRouter;
