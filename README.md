# Alrededor de los EE. UU. (Around the U.S.): proyecto completo

Proyecto 15 del programa de Desarrollo Web de TripleTen: **autenticación y conexión con la API propia**.

Este repositorio reúne las dos mitades de "Alrededor de los EE. UU.":

- `client/`: la aplicación de React + TypeScript (Vite). Es una galería de lugares con tarjetas, "me gusta", perfil editable y avatar.
- `server/`: la API REST de Express + TypeScript + MongoDB (Mongoose) que guarda usuarios y tarjetas.

En este sprint el front end deja la API de TripleTen y usa la API propia. Además, se agregan el **registro**, el **inicio de sesión** y el **cierre de sesión** con la API de autenticación de TripleTen.

## Funcionalidad

- Registro (`/signup`) e inicio de sesión (`/signin`) con validación de formularios.
- Ventana modal `InfoTooltip` con el resultado del registro y los errores del inicio de sesión.
- La ruta `/` está protegida con `ProtectedRoute`. Un visitante termina en `/signin` desde cualquier ruta, y un usuario con sesión que abre `/signin` o `/signup` vuelve a `/`.
- El token (JWT) se guarda en `localStorage` con la clave `jwt`. Al recargar la página se comprueba con `/users/me` y la sesión se restaura sin pasar por `/signin`. Mientras llega esa respuesta se muestra un indicador de carga.
- El encabezado cambia según la sesión. El visitante ve un enlace a «Regístrate» o «Iniciar sesión». El usuario con sesión ve su email y «Cerrar sesión», y en móvil esos datos van dentro de un menú hamburguesa.
- Cerrar sesión borra el token y devuelve la aplicación al estado de visitante.
- La funcionalidad anterior se conserva y ahora pasa por la API propia (`http://localhost:3001`): cargar tarjetas y perfil, editar perfil y avatar, agregar y eliminar tarjetas, y dar y quitar «me gusta».

## Capturas

| Inicio de sesión | Registro | Registro correcto |
| --- | --- | --- |
| ![Inicio de sesión](docs/screenshots/01-signin.png) | ![Registro](docs/screenshots/02-signup.png) | ![Registro correcto](docs/screenshots/03-tooltip-success.png) |

| Error | Página principal | Menú móvil |
| --- | --- | --- |
| ![Error](docs/screenshots/04-tooltip-fail.png) | ![Página principal](docs/screenshots/05-main.png) | ![Menú móvil](docs/screenshots/07-mobile-menu.png) |

## Tecnologías y técnicas

- **Front end:** React 19, TypeScript, Vite, React Router (`BrowserRouter`, `Routes`, `Navigate`, `useNavigate`, `useLocation`, `Link`), Context API (`CurrentUserContext`), un hook propio de validación (`useFormValidation`), CSS con la metodología BEM y diseño adaptable.
- **Back end:** Node.js, Express 5, TypeScript, MongoDB con Mongoose, `cors`.
- **Autenticación:** API de TripleTen (`https://se-register-api.en.tripleten-services.com/v1`) con JWT. Todas sus peticiones están en `client/src/utils/auth.ts` y se llaman desde `App.tsx`.

## Estructura

```
web_project_around_full/
├── client/                 # React (puerto 3000)
│   ├── index.html
│   └── src/
│       ├── main.tsx        # BrowserRouter
│       ├── index.css
│       ├── blocks/         # CSS por bloque (BEM), incluidos auth.css y preloader.css
│       ├── components/
│       │   ├── App.tsx     # estado, rutas y TODAS las peticiones
│       │   ├── Header/  Footer/  Main/ (Card, Popup, EditProfile, EditAvatar, NewCard, ImagePopup, RemoveCard)
│       │   ├── Login/  Register/  ProtectedRoute/  InfoTooltip/  Preloader/
│       ├── contexts/CurrentUserContext.tsx
│       ├── hooks/useFormValidation.ts
│       ├── images/
│       └── utils/
│           ├── api.ts      # API propia (http://localhost:3001)
│           ├── auth.ts     # register, authorize, checkToken
│           └── token.ts    # getToken / setToken / removeToken (localStorage)
├── server/                 # Express (puerto 3001)
│   └── src/ (app.ts, routes/, controllers/, models/, middleware/)
├── .gitignore
└── package.json            # install:all, dev:server, dev:client
```

## Cómo ejecutarlo

Requisitos: Node.js 20 o superior, y MongoDB corriendo en `mongodb://127.0.0.1:27017`.

```bash
npm run install:all     # instala client/ y server/
npm run dev:server      # API en http://localhost:3001 (necesita MongoDB)
npm run dev:client      # React en http://localhost:3000
```

Corre cada comando `dev` en su propia terminal.

> La API todavía usa el middleware temporal que pone `req.user._id`. En la base de datos `aroundb` tiene que existir un usuario con ese `_id` (está en `server/src/app.ts`). Si no existe, `GET /users/me` responde 404 y el perfil no carga.

## Decisiones

- **Dos APIs con papeles separados.** La API propia (`utils/api.ts`) da las tarjetas y el perfil, sin token fijo ni encabezado `authorization`. La API de TripleTen (`utils/auth.ts`) solo atiende `/signup`, `/signin` y `/users/me`. Esa última es la única petición con `Authorization: Bearer <token>`.
- **CORS en el servidor.** `app.use(cors({ origin: "http://localhost:3000" }))` va antes de las rutas, así el navegador deja que el front end lea las respuestas de la API.
- **Comprobación del token sin parpadeo.** `isCheckingToken` empieza en `true` cuando hay un token guardado. Mientras dura la comprobación, `ProtectedRoute` y las páginas `/signin` y `/signup` muestran un `Preloader` en lugar de redirigir.
- **Las peticiones viven en App.** `Login` y `Register` solo guardan su estado (`email` y `password`) y entregan los datos a `App` por props.
- **Perfil y tarjetas, una sola vez.** Se piden cuando la sesión queda iniciada: al montar, si el token es válido, o justo después del login.
- La API devuelve las tarjetas más nuevas primero (`sort({ createdAt: -1 })`), igual que se muestran al agregarlas.
- La validación de "Acerca de mí" del cliente se alineó con el modelo del servidor (máximo 30 caracteres).

## Seguridad (análisis)

- **Contenido de los usuarios.** Los nombres, la descripción, los títulos de las tarjetas y el email se muestran como texto con JSX (`{currentUser.name}`). React escapa ese contenido, y el proyecto no usa `dangerouslySetInnerHTML` ni `innerHTML`, así que un texto con `<script>` no se ejecuta.
- **Dónde se guarda el token.** El JWT está en `localStorage` porque así lo pide el proyecto. Es cómodo, pero cualquier script que corra en la página puede leerlo, así que una vulnerabilidad XSS permitiría robarlo. La alternativa más segura es una cookie `httpOnly` (y `Secure`, `SameSite`) que pone el servidor y que JavaScript no puede leer. Eso se implementará en el próximo sprint, cuando la autenticación pase al back end propio.
- **Pendiente en el servidor.** La API todavía identifica al usuario con un `_id` fijo, y cualquiera puede borrar cualquier tarjeta. En el próximo sprint se protegerán las rutas con autenticación y se comprobará el dueño de cada tarjeta en el servidor.

## Autor

Carlos Mauricio Navarrete Magaña: proyecto del programa de Desarrollo Web de TripleTen.
