import { verifyToken } from '../config/jwt.js';

function unauthorized(message) {
  const err = new Error(message);
  err.status = 401;
  return err;
}

export function requireAuth(req, res, next) {
  const header = req.headers.authorization;

  if (!header) {
    return next(unauthorized('Token chahiye'));
  }

  const [scheme, token] = header.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return next(unauthorized('Authorization header ka format galat hai'));
  }

  try {
    const payload = verifyToken(token);
    req.user = { id : Number(payload.sub), username : payload.username };
    next();
  } catch (err) {
    next(unauthorized('Token galat ya expire ho gaya'));
  }
}