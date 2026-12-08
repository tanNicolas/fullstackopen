import logger from './logger.js';
import { SECRET } from './config.js';
import jwt from 'jsonwebtoken';
import { Session } from '../models/session.js';

export const errorHandler = (error, req, res, next) => {
  logger.error(error.message);
  if (error.name === 'SequelizeValidationError') {
    return res.status(400).json({ error: error.errors.map(e => e.message) });
  } else if (error.message.includes('No likes provided')) {
    return res.status(400).json({ error: 'Provide a likes number' });
  } else if (error.name === 'SequelizeUniqueConstraintError') {
    return res.status(400).json({ error: error.errors.map(e => e.message) });
  }
  next(error);
};

export const tokenExtractor = async (req, res, next) => {
  const authorization = req.get('Authorization');
  if (authorization && authorization.toLowerCase().startsWith('bearer ')) {
    try {
      const token = authorization.substring(7);
      req.decodedToken = jwt.verify(token, SECRET);
      const activeSession = await Session.findOne({ where: { token } });
      if (!activeSession) {
        return res.status(401).json({ error: 'session not found' });
      }
    } catch (error) {
      if (error.name == 'TokenExpiredError') {
        return res.status(401).json({ error: 'expired token' });
      } else {
        return res.status(401).json({ error: 'token invalid' });
      }
    }
  } else {
    return res.status(401).json({ error: 'token missing' });
  }
  next();
};
