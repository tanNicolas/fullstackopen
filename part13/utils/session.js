import jwt from 'jsonwebtoken';

export function verifyToken(token, secretKey) {
  try {
    jwt.verify(token, secretKey);
    return true;
  } catch (err) {
    return false;
  }
}
