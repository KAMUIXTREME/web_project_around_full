import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import { PORT, MONGO_URI, CLIENT_ORIGIN } from './config.js';
import router from './routes/index.js';
import auth from './middleware/auth.js';
import { signinLimiter, signupLimiter } from './middleware/limiters.js';
import { createUser, login } from './controllers/users.js';
import { errorHandler, notFoundHandler } from './middleware/error-handler.js';

const app = express();

// En Vercel las peticiones llegan a través de un proxy: así Express (y los
// limitadores) ven la IP real de quien pide.
app.set('trust proxy', 1);

app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json());

// Ruta de estado: siempre responde lo mismo, sin base de datos ni token.
app.get('/health', (_req, res) => {
  res.send({ status: 'ok' });
});

// Registro e inicio de sesión: abiertas, cada una con su limitador.
app.post('/signup', signupLimiter, createUser);
app.post('/signin', signinLimiter, login);

// Todo lo que sigue exige un token válido.
app.use(auth);
app.use(router);
app.use(notFoundHandler);
app.use(errorHandler);

mongoose
  .connect(MONGO_URI, { maxPoolSize: 10 })
  .then(() => {
    console.log('Conectado a MongoDB');
    app.listen(PORT, () => {
      console.log(`Servidor ejecutándose en el puerto ${PORT}`);
    });
  })
  .catch((err: unknown) => {
    console.error('Error al conectar con MongoDB', err);
  });
