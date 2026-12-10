import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import HttpError from '../utils/http-error.js';
import { JWT_SECRET } from '../config.js';

const unauthorized = () => new HttpError(401, 'Se requiere autorización');

// Exige el encabezado "Authorization: Bearer <token>" y deja el payload en
// req.user. Cualquier problema con el token responde 401, nunca 500.
const auth = (req: Request, _res: Response, next: NextFunction): void => {
  const { authorization } = req.headers;

  if (!authorization || !authorization.startsWith('Bearer ')) {
    next(unauthorized());
    return;
  }

  const token = authorization.slice('Bearer '.length).trim();

  try {
    const payload = jwt.verify(token, JWT_SECRET);

    if (typeof payload === 'string' || typeof payload._id !== 'string') {
      next(unauthorized());
      return;
    }

    req.user = { _id: payload._id };
    next();
  } catch {
    next(unauthorized());
  }
};

export default auth;
