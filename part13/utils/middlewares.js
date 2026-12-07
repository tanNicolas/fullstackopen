import logger from './logger.js';
import { SECRET } from './config.js';
import jwt from 'jsonwebtoken';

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

export const tokenExtractor = (req, res, next) => {
  const authorization = req.get('Authorization');
  if (authorization && authorization.toLowerCase().startsWith('bearer ')) {
    try {
      req.decodedToken = jwt.verify(authorization.substring(7), SECRET);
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
