import logger from './logger.js';

export const errorHandler = (error, req, res, next) => {
  logger.error(error.message);
  if (error.name === 'SequelizeValidationError') {
    return res.status(400).json({ error: error.errors.map(e => e.message) });
  } else if (error.message.includes('No likes provided')) {
    return res.status(400).json({ error: 'Provide a likes number' });
  }
  next(error);
};
