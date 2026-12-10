import 'dotenv/config';

// Lee una variable obligatoria de .env y se detiene si falta.
const requireEnv = (name: string): string => {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Falta la variable de entorno ${name}`);
  }

  return value;
};

export const PORT = process.env.PORT ?? '3001';
export const MONGO_URI = requireEnv('MONGO_URI');
export const JWT_SECRET = requireEnv('JWT_SECRET');
export const CLIENT_ORIGIN = requireEnv('CLIENT_ORIGIN');
