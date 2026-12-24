<p align="center"><a href="#español">Español</a> · <a href="#english">English</a></p>

<a id="español"></a>

# Around the U.S. · Full Stack

<p align="center">
  <strong>Galería de lugares con cuentas de usuario, desplegada en Vercel</strong><br>
  Cada persona crea su cuenta, edita su perfil y su avatar, agrega y elimina tarjetas con fotos y les da «me gusta».
</p>

<p align="center">
  <a href="https://around-client-ten.vercel.app"><img alt="Demo en vivo" src="https://img.shields.io/badge/Demo-Ver%20en%20vivo-2563eb?style=for-the-badge"></a>
  <a href="https://around-api-theta.vercel.app/health"><img alt="Estado de la API" src="https://img.shields.io/badge/API-Estado-16a34a?style=for-the-badge"></a>
</p>

<p align="center">
  <img alt="React 19" src="https://img.shields.io/badge/React%2019-20232a?logo=react&logoColor=61dafb">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-646cff?logo=vite&logoColor=white">
  <img alt="Node.js" src="https://img.shields.io/badge/Node.js%2020%2B-339933?logo=nodedotjs&logoColor=white">
  <img alt="Express 5" src="https://img.shields.io/badge/Express%205-000000?logo=express&logoColor=white">
  <img alt="MongoDB" src="https://img.shields.io/badge/MongoDB-47a248?logo=mongodb&logoColor=white">
  <img alt="JWT" src="https://img.shields.io/badge/JWT-000000?logo=jsonwebtokens&logoColor=white">
  <img alt="Vercel" src="https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white">
</p>

> Proyecto 16 del programa de Desarrollo Web de TripleTen: **despliegue full stack**. Es la versión final de «Alrededor de los EE. UU.», que empezó como una página con HTML, CSS y JavaScript y terminó como una aplicación completa con servidor propio y autenticación.

![Página principal de Around the U.S. con la sesión iniciada](docs/screenshots/05-main.png)

## 🔗 Demo

| Parte | Dirección |
| --- | --- |
| Front end (Vercel) | **https://around-client-ten.vercel.app** |
| API (Vercel) | **https://around-api-theta.vercel.app** · estado: [`/health`](https://around-api-theta.vercel.app/health) |
| Base de datos | MongoDB Atlas |

## ✨ Funcionalidad

- **Registro** (`POST /signup`) con correo y contraseña. El perfil empieza con valores por defecto: «Jacques Cousteau», «Explorador» y un avatar.
- **Inicio de sesión** (`POST /signin`): la API devuelve un JWT válido por 7 días; el front end lo guarda en `localStorage` y lo manda en `Authorization: Bearer <token>`.
- **Sesión persistente:** al recargar la página, `GET /users/me` valida el token y trae el perfil.
- **Perfil:** editar nombre, descripción y avatar.
- **Tarjetas:** agregar, eliminar (con confirmación) y dar o quitar «me gusta». Cada cuenta ve solo sus propias tarjetas, de la más reciente a la más antigua.
- **Rutas protegidas** en React: quien no tiene sesión va a la página de inicio de sesión.
- **Cerrar sesión** borra el token y los datos del usuario.
- Diseño adaptable, con menú móvil.

| Inicio de sesión | Menú móvil |
| --- | --- |
| ![Inicio de sesión](docs/screenshots/01-signin.png) | ![Menú móvil](docs/screenshots/07-mobile-menu.png) |

## 🧰 Tecnologías

| Área | Herramientas |
| --- | --- |
| Front end | React 19, TypeScript, Vite, React Router, Context API (`CurrentUserContext`), hook propio de validación de formularios, CSS con BEM |
| Back end | Node.js, Express 5, TypeScript, MongoDB con Mongoose |
| Seguridad | bcrypt, jsonwebtoken, express-rate-limit, cors, validación en el servidor, manejo de errores centralizado |
| Calidad | ESLint, Prettier |
| Despliegue | Vercel (dos proyectos: `client` y `server`) · MongoDB Atlas |

### Seguridad y autorización

- Las contraseñas se guardan con hash de **bcrypt**.
- Un middleware que verifica el JWT protege todas las rutas salvo `/signup` y `/signin`.
- Antes de borrar una tarjeta o cambiar sus «me gusta», la API comprueba que exista (`404`) y que sea de quien la pide (`403`).
- El hash de la contraseña nunca sale en las respuestas, y el correo solo lo ve su dueño.
- Limitadores de peticiones separados para `POST /signin` y `POST /signup`.

## 🔌 API

| Ruta | Token | Respuesta correcta | Errores |
| --- | --- | --- | --- |
| `GET /health` | no | `{ "status": "ok" }` | — |
| `POST /signup` | no | `201` datos de la cuenta | 400, 409, 429 |
| `POST /signin` | no | `token` y `user` | 400, 401, 429 |
| `GET /users` | sí | nombre, descripción y avatar de cada persona | 401 |
| `GET /users/me` | sí | perfil propio (con email) | 401, 404 |
| `GET /users/:id` | sí | perfil (email solo si es el tuyo) | 400, 401, 404 |
| `PATCH /users/me` | sí | perfil actualizado | 400, 401 |
| `PATCH /users/me/avatar` | sí | perfil actualizado | 400, 401 |
| `GET /cards` | sí | tus tarjetas | 401 |
| `POST /cards` | sí | `201` tarjeta creada | 400, 401 |
| `DELETE /cards/:id` | sí | tarjeta borrada | 400, 401, 403, 404 |
| `PUT /cards/:id/likes` | sí | tarjeta con el «me gusta» | 400, 401, 403, 404 |
| `DELETE /cards/:id/likes` | sí | tarjeta sin el «me gusta» | 400, 401, 403, 404 |

Las respuestas de error traen solo el campo `message`. Un `500` responde «Ha ocurrido un error en el servidor», y el detalle queda en los registros del servidor.

## 🗂️ Estructura

```
web_project_around_full/
├── client/                    # React + Vite + TypeScript
│   ├── vercel.json            # cualquier ruta devuelve index.html
│   └── src/
│       ├── components/        # App, Header, Main, Card, Popup, Login, Register, ProtectedRoute...
│       ├── contexts/          # CurrentUserContext
│       ├── hooks/             # useFormValidation
│       └── utils/             # api.ts, auth.ts, token.ts, constants.ts
├── server/                    # Express + Mongoose + TypeScript
│   └── src/
│       ├── app.ts             # /health, /signup, /signin, auth y rutas
│       ├── controllers/       # users.ts, cards.ts
│       ├── middleware/        # auth.ts, limiters.ts, error-handler.ts
│       ├── models/            # user.ts, card.ts
│       └── routes/
└── package.json               # install:all, dev:server, dev:client, build:*
```

## 🚀 Cómo ejecutarlo en local

Requisitos: Node.js 20 o superior y MongoDB corriendo en `mongodb://127.0.0.1:27017`.

```bash
git clone https://github.com/KAMUIXTREME/web_project_around_full.git
cd web_project_around_full
npm run install:all
cp server/.env.example server/.env   # genera tu JWT_SECRET:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'));"
cp client/.env.example client/.env
npm run dev:server   # API en http://localhost:3001
npm run dev:client   # React en http://localhost:3000
```

Corre cada comando `dev` en su propia terminal. Variables: `MONGO_URI`, `PORT`, `JWT_SECRET` y `CLIENT_ORIGIN` en `server/.env`; `VITE_API_URL` en `client/.env`.

## 🧠 Lo que construí y aprendí

- Unir un front end de React con una **API propia** y una base de datos **MongoDB**.
- Implementar **registro, inicio de sesión y sesión persistente** con JWT.
- Aplicar **autorización por dueño** de los datos (`403`) y cuidar la privacidad en las respuestas.
- Añadir defensas básicas: **bcrypt**, **rate limiting** y validación en el servidor.
- **Desplegar** front end y back end por separado en Vercel con variables de entorno y CORS.

## 👤 Autor

**Carlos Mauricio Navarrete Magaña** · Junior Full-Stack Developer · Uruapan, Michoacán, México
[GitHub](https://github.com/KAMUIXTREME) · [Correo](mailto:kamuixtreme@gmail.com)

<br>

---

<a id="english"></a>

# Around the U.S. · Full Stack

<p align="center">
  <strong>Places gallery with user accounts, deployed on Vercel</strong><br>
  Each person creates an account, edits their profile and avatar, adds and deletes photo cards and likes them.
</p>

<p align="center">
  <a href="https://around-client-ten.vercel.app"><img alt="Live demo" src="https://img.shields.io/badge/Demo-Live%20demo-2563eb?style=for-the-badge"></a>
  <a href="https://around-api-theta.vercel.app/health"><img alt="API status" src="https://img.shields.io/badge/API-Status-16a34a?style=for-the-badge"></a>
</p>

<p align="center">
  <img alt="React 19" src="https://img.shields.io/badge/React%2019-20232a?logo=react&logoColor=61dafb">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-646cff?logo=vite&logoColor=white">
  <img alt="Node.js" src="https://img.shields.io/badge/Node.js%2020%2B-339933?logo=nodedotjs&logoColor=white">
  <img alt="Express 5" src="https://img.shields.io/badge/Express%205-000000?logo=express&logoColor=white">
  <img alt="MongoDB" src="https://img.shields.io/badge/MongoDB-47a248?logo=mongodb&logoColor=white">
  <img alt="JWT" src="https://img.shields.io/badge/JWT-000000?logo=jsonwebtokens&logoColor=white">
  <img alt="Vercel" src="https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white">
</p>

> Project 16 of the TripleTen Web Development program: **full-stack deployment**. It is the final version of "Around the U.S.", which started as an HTML, CSS and JavaScript page and ended as a complete application with its own server and authentication.

![Around the U.S. main page with a logged-in session](docs/screenshots/05-main.png)

## 🔗 Demo

| Part | Address |
| --- | --- |
| Front end (Vercel) | **https://around-client-ten.vercel.app** |
| API (Vercel) | **https://around-api-theta.vercel.app** · status: [`/health`](https://around-api-theta.vercel.app/health) |
| Database | MongoDB Atlas |

## ✨ Features

- **Sign-up** (`POST /signup`) with email and password. The profile starts with default values: "Jacques Cousteau", "Explorador" and an avatar.
- **Login** (`POST /signin`): the API returns a JWT valid for 7 days; the front end stores it in `localStorage` and sends it as `Authorization: Bearer <token>`.
- **Persistent session:** on page reload, `GET /users/me` validates the token and loads the profile.
- **Profile:** edit name, description and avatar.
- **Cards:** add, delete (with confirmation) and like or unlike. Each account only sees its own cards, newest first.
- **Protected routes** in React: users without a session are sent to the login page.
- **Logout** removes the token and the user data.
- Responsive layout with a mobile menu.

| Login | Mobile menu |
| --- | --- |
| ![Login](docs/screenshots/01-signin.png) | ![Mobile menu](docs/screenshots/07-mobile-menu.png) |

## 🧰 Tech stack

| Area | Tools |
| --- | --- |
| Front end | React 19, TypeScript, Vite, React Router, Context API (`CurrentUserContext`), custom form validation hook, CSS with BEM |
| Back end | Node.js, Express 5, TypeScript, MongoDB with Mongoose |
| Security | bcrypt, jsonwebtoken, express-rate-limit, cors, server-side validation, centralized error handling |
| Quality | ESLint, Prettier |
| Deployment | Vercel (two projects: `client` and `server`) · MongoDB Atlas |

### Security and authorization

- Passwords are stored as **bcrypt** hashes.
- A middleware that verifies the JWT protects every route except `/signup` and `/signin`.
- Before deleting a card or changing its likes, the API checks that it exists (`404`) and then that it belongs to the requester (`403`).
- The password hash is never included in responses, and only the owner can see their email.
- Separate rate limiters for `POST /signin` and `POST /signup`.

## 🔌 API

| Route | Token | Success response | Errors |
| --- | --- | --- | --- |
| `GET /health` | no | `{ "status": "ok" }` | — |
| `POST /signup` | no | `201` account data | 400, 409, 429 |
| `POST /signin` | no | `token` and `user` | 400, 401, 429 |
| `GET /users` | yes | name, description and avatar of each person | 401 |
| `GET /users/me` | yes | own profile (with email) | 401, 404 |
| `GET /users/:id` | yes | profile (email only if it is yours) | 400, 401, 404 |
| `PATCH /users/me` | yes | updated profile | 400, 401 |
| `PATCH /users/me/avatar` | yes | updated profile | 400, 401 |
| `GET /cards` | yes | your cards | 401 |
| `POST /cards` | yes | `201` created card | 400, 401 |
| `DELETE /cards/:id` | yes | deleted card | 400, 401, 403, 404 |
| `PUT /cards/:id/likes` | yes | card with the like | 400, 401, 403, 404 |
| `DELETE /cards/:id/likes` | yes | card without the like | 400, 401, 403, 404 |

Error responses only contain the `message` field. A `500` responds "Ha ocurrido un error en el servidor", and the details stay in the server logs.

## 🗂️ Structure

```
web_project_around_full/
├── client/                    # React + Vite + TypeScript
│   ├── vercel.json            # every route returns index.html
│   └── src/
│       ├── components/        # App, Header, Main, Card, Popup, Login, Register, ProtectedRoute...
│       ├── contexts/          # CurrentUserContext
│       ├── hooks/             # useFormValidation
│       └── utils/             # api.ts, auth.ts, token.ts, constants.ts
├── server/                    # Express + Mongoose + TypeScript
│   └── src/
│       ├── app.ts             # /health, /signup, /signin, auth and routes
│       ├── controllers/       # users.ts, cards.ts
│       ├── middleware/        # auth.ts, limiters.ts, error-handler.ts
│       ├── models/            # user.ts, card.ts
│       └── routes/
└── package.json               # install:all, dev:server, dev:client, build:*
```

## 🚀 Running locally

Requirements: Node.js 20 or newer and MongoDB running at `mongodb://127.0.0.1:27017`.

```bash
git clone https://github.com/KAMUIXTREME/web_project_around_full.git
cd web_project_around_full
npm run install:all
cp server/.env.example server/.env   # generate your JWT_SECRET:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'));"
cp client/.env.example client/.env
npm run dev:server   # API at http://localhost:3001
npm run dev:client   # React at http://localhost:3000
```

Run each `dev` command in its own terminal. Variables: `MONGO_URI`, `PORT`, `JWT_SECRET` and `CLIENT_ORIGIN` in `server/.env`; `VITE_API_URL` in `client/.env`.

## 🧠 What I built and learned

- Connecting a React front end to an **own API** and a **MongoDB** database.
- Implementing **sign-up, login and persistent sessions** with JWT.
- Applying **owner-based authorization** (`403`) and protecting privacy in responses.
- Adding basic defenses: **bcrypt**, **rate limiting** and server-side validation.
- **Deploying** front end and back end separately on Vercel with environment variables and CORS.

## 👤 Author

**Carlos Mauricio Navarrete Magaña** · Junior Full-Stack Developer · Uruapan, Michoacán, Mexico
[GitHub](https://github.com/KAMUIXTREME) · [Email](mailto:kamuixtreme@gmail.com)

<p align="center"><a href="#español">Español</a> · <a href="#english">English</a></p>
