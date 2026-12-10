import type { Request, Response, NextFunction } from 'express';

type AppError = Error & { statusCode?: number; status?: number };

export const notFoundHandler = (_req: Request, res: Response): void => {
  res.status(404).send({ message: 'Recurso solicitado no encontrado' });
};

// Único lugar donde se responden los errores de toda la API.
export const errorHandler = (
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  // Registramos el error en el servidor para poder depurarlo
  console.error(err);

  // statusCode lo ponemos nosotros; status lo trae, por ejemplo,
  // express.json() cuando el cuerpo no es un JSON válido.
  let statusCode = err.statusCode ?? err.status ?? 500;

  // Los errores de validación y de casteo de Mongoose son culpa del cliente (400)
  if (err.name === 'ValidationError' || err.name === 'CastError') {
    statusCode = 400;
  }

  // Ocultamos el mensaje real de los errores 500 por seguridad
  const message =
    statusCode === 500 ? 'Ha ocurrido un error en el servidor' : err.message;

  res.status(statusCode).send({ message });
};
