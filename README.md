# Alrededor de los EE. UU. (Around the U.S.): proyecto full stack

Proyecto 16 del programa de Desarrollo Web de TripleTen: **despliegue full stack**.

"Alrededor de los EE. UU." es una galería de lugares: cada persona crea su cuenta, edita su perfil y su avatar, agrega y elimina tarjetas con fotos y les da "me gusta". Con este sprint el proyecto queda terminado: autenticación en el servidor propio, datos que le pertenecen a cada cuenta y una dirección pública.

## Despliegues

- **Front end:** https://around-client-ten.vercel.app
- **API:** https://around-api-theta.vercel.app (estado: [`/health`](https://around-api-theta.vercel.app/health))

## Funcionalidad

- **Registro** (`POST /signup`) con correo y contraseña. El perfil empieza con valores por defecto: "Jacques Cousteau", "Explorador" y un avatar.
- **Inicio de sesión** (`POST /signin`): la API devuelve un JWT que vale 7 días y los datos de la cuenta. El front end lo guarda en `localStorage` y lo manda en el encabezado `Authorization: Bearer <token>` de cada petición.
- **Sesión persistente:** al recargar la página, una sola petición a `GET /users/me` valida el token y trae el perfil completo.
- **Perfil:** editar el nombre, la descripción y el avatar.
- **Tarjetas:** agregar, eliminar y dar o quitar "me gusta". Cada cuenta ve solo sus propias tarjetas, de la más reciente a la más antigua.
- **Cerrar sesión** borra el token y los datos del usuario.

## Capturas

| Inicio de sesión | Registro | Registro correcto |
| --- | --- | --- |
| ![Inicio de sesión](docs/screenshots/01-signin.png) | ![Registro](docs/screenshots/02-signup.png) | ![Registro correcto](docs/screenshots/03-tooltip-success.png) |

| Error | Página principal | Menú móvil |
| --- | --- | --- |
| ![Error](docs/screenshots/04-tooltip-fail.png) | ![Página principal](docs/screenshots/05-main.png) | ![Menú móvil](docs/screenshots/07-mobile-menu.png) |

## Tecnologías y técnicas

- **Front end:** React 19, TypeScript, Vite, React Router, Context API (`CurrentUserContext`), un hook propio de validación de formularios, CSS con BEM y diseño adaptable.
- **Back end:** Node.js, Express 5, TypeScript, MongoDB con Mongoose.
- **Autenticación:** contraseñas con hash de `bcrypt` y tokens JWT (`jsonwebtoken`) firmados con una clave que vive en `.env`.
- **Autorización:** un middleware que verifica el JWT protege todas las rutas salvo `/signup` y `/signin`. Antes de borrar una tarjeta o cambiar sus "me gusta", la API comprueba que exista (`404`) y después que sea de quien la pide (`403`).
- **Privacidad:** los controladores nombran los campos que devuelven: el hash no sale nunca, y el correo solo lo ve su dueño.
- **Defensas:** limitadores de peticiones separados para `POST /signin` y `POST /signup` (`express-rate-limit`), validación en el servidor y manejo de errores centralizado.
- **Despliegue:** MongoDB Atlas (plan gratuito) y dos proyectos de Vercel (plan Hobby) creados desde este repositorio, uno con el Root Directory en `server` y otro en `client`.

## Estructura

```
web_project_around_full/
├── client/                    # React + Vite
│   ├── .env.example           # VITE_API_URL
│   ├── vercel.json            # cualquier ruta devuelve index.html
│   └── src/
│       ├── components/App.tsx # estado, rutas y peticiones
│       ├── types/types.ts     # un solo tipo para la persona (UserData)
│       └── utils/
│           ├── constants.ts   # API_URL (import.meta.env.VITE_API_URL)
│           ├── api.ts         # perfil y tarjetas, con el token en cada petición
│           ├── auth.ts        # /signup y /signin
│           └── token.ts       # localStorage
├── server/                    # Express + Mongoose
│   ├── .env.example           # MONGO_URI, PORT, JWT_SECRET, CLIENT_ORIGIN
│   └── src/
│       ├── app.ts             # /health, /signup, /signin, auth y rutas
│       ├── config.ts          # lee las variables de .env
│       ├── controllers/       # users.ts (createUser, login...) y cards.ts
│       ├── middleware/        # auth.ts, limiters.ts, error-handler.ts
│       ├── models/            # user.ts y card.ts
│       ├── routes/
│       └── utils/http-error.ts
└── package.json               # install:all, dev:server, dev:client, build:*
```

## Cómo ejecutarlo en tu computadora

Requisitos: Node.js 20 o superior y MongoDB corriendo en `mongodb://127.0.0.1:27017`.

```bash
npm run install:all
cp server/.env.example server/.env   # y genera tu JWT_SECRET:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'));"
cp client/.env.example client/.env
npm run dev:server   # API en http://localhost:3001
npm run dev:client   # React en http://localhost:3000
```

Corre cada comando `dev` en su propia terminal.

## API

| Ruta | Token | Respuesta correcta | Errores |
| --- | --- | --- | --- |
| `GET /health` | no | `{ "status": "ok" }` | — |
| `POST /signup` | no | `201` `_id`, `email`, `name`, `about`, `avatar` | 400, 409, 429 |
| `POST /signin` | no | `token` y `user` | 400, 401, 429 |
| `GET /users` | sí | nombre, descripción y avatar de cada persona | 401 |
| `GET /users/me` | sí | perfil propio (con email) | 401, 404 |
| `GET /users/:id` | sí | perfil (email solo si es el tuyo) | 400, 401, 404 |
| `PATCH /users/me` | sí | perfil actualizado | 400, 401 |
| `PATCH /users/me/avatar` | sí | perfil actualizado | 400, 401 |
| `GET /cards` | sí | tus tarjetas, de la más reciente a la más antigua | 401 |
| `POST /cards` | sí | `201` tarjeta creada | 400, 401 |
| `DELETE /cards/:id` | sí | tarjeta borrada | 400, 401, 403, 404 |
| `PUT /cards/:id/likes` | sí | tarjeta con el "me gusta" | 400, 401, 403, 404 |
| `DELETE /cards/:id/likes` | sí | tarjeta sin el "me gusta" | 400, 401, 403, 404 |

Las respuestas de error traen solo el campo `message`. Un `500` responde "Ha ocurrido un error en el servidor", y el detalle queda en los registros del servidor.

## Autor

Carlos Mauricio Navarrete Magaña: proyecto del programa de Desarrollo Web de TripleTen.
