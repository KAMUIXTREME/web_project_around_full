import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import router from './routes/index.js';
import { errorHandler, notFoundHandler } from './middleware/error-handler.js';

const { PORT = 3001 } = process.env;
const app = express();

// Permite que el front end (http://localhost:3000) lea las respuestas de la API
app.use(cors({ origin: 'http://localhost:3000' }));

app.use(express.json());

// Autorización temporal: se reemplazará cuando se implemente la autenticación
app.use((req, _res, next) => {
  req.user = {
    _id: '6b13ec21a67d9be33590fd61',
  };

  next();
});

app.use(router);
app.use(notFoundHandler);
app.use(errorHandler);

mongoose
  .connect('mongodb://127.0.0.1:27017/aroundb')
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor ejecutándose en el puerto ${PORT}`);
    });
  })
  .catch((err: unknown) => {
    console.error('Error al conectar con MongoDB', err);
  });
