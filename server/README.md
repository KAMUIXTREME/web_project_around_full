# Alrededor de los EE. UU.: API

API REST de Express + TypeScript + MongoDB (Mongoose) para "Alrededor de los EE. UU.". Registra cuentas, emite tokens JWT y guarda perfiles y tarjetas que pertenecen a cada usuario.

Desplegada en https://around-api-theta.vercel.app. Las rutas y los códigos de estado están en el [README principal](../README.md#api).

## Variables de entorno

Copia `.env.example` a `.env` y completa los valores:

| Variable | Para qué sirve |
| --- | --- |
| `MONGO_URI` | Cadena de conexión, con el nombre de la base (`aroundb`) entre la barra y el `?` |
| `PORT` | Puerto local (3001) |
| `JWT_SECRET` | Clave para firmar los tokens. Genérala con `node -e "console.log(require('crypto').randomBytes(32).toString('hex'));"` |
| `CLIENT_ORIGIN` | Dirección del front end que puede leer las respuestas (CORS) |

## Scripts

```bash
npm run dev     # tsx watch src/app.ts
npm run build   # tsc → dist/
npm run start   # node dist/app.js
npm run lint    # eslint src/
```

## Ajustes para Vercel

- `mongoose.connect(MONGO_URI, { maxPoolSize: 10 })`: cada instancia serverless abre como máximo 10 conexiones.
- `app.set('trust proxy', 1)`: Express (y los limitadores) ven la IP real detrás del proxy de Vercel.
- `GET /health` responde siempre `{ "status": "ok" }`, sin base de datos ni token.
