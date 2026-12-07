import jwt from 'jsonwebtoken';
import { Router } from 'express';
import { SECRET, TOKEN_EXPIRATION } from '../utils/config.js';
import { User } from '../models/index.js';
import { Session } from '../models/session.js';
import { verifyToken } from '../utils/session.js';

const loginRouter = Router();

loginRouter.post('/', async (request, response) => {
  const body = request.body;

  const user = await User.findOne({
    where: {
      username: body.username
    }
  });

  // const passwordCorrect = body.password === SECRET;
  // simply ignore passwords

  if (!user) {
    return response.status(401).json({
      error: 'invalid username'
    });
  }

  const existingSession = await Session.findOne({ userId: user.id });
  let validToken;
  let userForToken;
  let token;
  if (existingSession) {
    validToken = verifyToken(existingSession.token, SECRET);
    if (validToken) {
      return response.status(200).send({
        token: existingSession.token,
        username: user.username,
        name: user.name
      });
    } else {
      userForToken = {
        username: user.username,
        id: user.id
      };
      token = jwt.sign(userForToken, SECRET, { expiresIn: TOKEN_EXPIRATION });
      await existingSession.update({ token: token });
      return response.status(200).send({
        token: existingSession.toJSON().token,
        username: user.username,
        name: user.name
      });
    }
  }

  userForToken = {
    username: user.username,
    id: user.id
  };
  token = jwt.sign(userForToken, SECRET, { expiresIn: TOKEN_EXPIRATION });
  await Session.create({ user_id: user.id, token });

  response
    .status(200)
    .send({ token, username: user.username, name: user.name });
});

export default loginRouter;
