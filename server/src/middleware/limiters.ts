import { rateLimit } from 'express-rate-limit';

// Cada ruta de autenticación tiene su propia ventana y su propio tope.
export const signinLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  limit: 10,
  message: {
    message:
      'Demasiados intentos de inicio de sesión. Inténtalo de nuevo más tarde.',
  },
});

export const signupLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hora
  limit: 20,
  message: {
    message:
      'Demasiados registros desde esta dirección. Inténtalo de nuevo más tarde.',
  },
});
