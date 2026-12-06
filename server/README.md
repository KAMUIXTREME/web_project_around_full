# Alrededor de los EE.UU. — API (web_project_around_express)

## Descripción

Servidor back end para el proyecto "Alrededor de los EE.UU.", construido con Node.js, Express, TypeScript y MongoDB. Esta API REST permite gestionar usuarios y tarjetas de lugares: consultar, crear y actualizar perfiles, y dar o quitar likes a las tarjetas. Los datos se almacenan en una base de datos MongoDB a través de Mongoose.

### Funcionalidad

- Consultar todos los usuarios y un usuario por su `_id`.
- Consultar y actualizar el perfil y el avatar del usuario actual.
- Crear usuarios y tarjetas, con validación de campos y de URLs.
- Consultar, crear y eliminar tarjetas.
- Dar y quitar like a una tarjeta (sin likes duplicados).
- Incluir el campo `isLiked` en todas las respuestas que devuelven tarjetas.
- Manejo centralizado de errores: 400 (datos o `_id` inválidos), 404 (recurso o ruta inexistente) y 500 (error del servidor).

## Rutas

| Solicitud | Respuesta | Error |
| --- | --- | --- |
| `GET /users` | Lista de todos los usuarios | 500 |
| `GET /users/me` | Datos del usuario actual | 404 / 500 |
| `GET /users/:id` | Usuario con ese `_id` | 400 / 404 / 500 |
| `POST /users` | Usuario creado (`name`, `about`, `avatar`) | 400 / 500 |
| `PATCH /users/me` | Perfil actualizado (`name`, `about`) | 400 / 404 / 500 |
| `PATCH /users/me/avatar` | Avatar actualizado (`avatar`) | 400 / 404 / 500 |
| `GET /cards` | Lista de tarjetas, cada una con `isLiked` | 500 |
| `POST /cards` | Tarjeta creada (`name`, `link`) | 400 / 500 |
| `DELETE /cards/:id` | Tarjeta eliminada | 400 / 404 / 500 |
| `PUT /cards/:id/likes` | Tarjeta con el like agregado | 400 / 404 / 500 |
| `DELETE /cards/:id/likes` | Tarjeta con el like eliminado | 400 / 404 / 500 |
| Cualquier otra ruta | — | 404 `{ "message": "Recurso solicitado no encontrado" }` |

Los errores se responden con `{ "message": "..." }`. El 500 usa el mensaje `"Ha ocurrido un error en el servidor"`.

## Tecnologías y técnicas

- **Node.js** y **Express 5** para el servidor y el enrutamiento.
- **TypeScript** con Módulos ES (`"type": "module"`).
- **MongoDB** y **Mongoose** para los esquemas, modelos y la persistencia.
- Validación de esquemas (longitud, campos obligatorios) y validadores personalizados con expresiones regulares para las URLs (`avatar` y `link`).
- Middleware de autorización temporal que agrega `req.user` a cada petición (se sustituirá por autenticación en un sprint posterior).
- Middleware centralizado de manejo de errores.
- Arquitectura modular: `models/`, `controllers/`, `routes/` y `middleware/`.
- **tsx** para el modo de desarrollo con hot reload.
- **ESLint** (`@eslint/js`, `typescript-eslint`) y **Prettier** (`eslint-config-prettier`) para la calidad y el formato del código.
- **EditorConfig** para un estilo consistente entre editores.

## Cómo ejecutar el proyecto

Requisitos: Node.js, npm y un servidor MongoDB en `mongodb://127.0.0.1:27017/aroundb`.

```bash
npm install       # instala las dependencias
npm run dev       # inicia el servidor con hot reload en http://localhost:3000
npm run build     # compila TypeScript de src/ a dist/
npm run start     # inicia la versión compilada en http://localhost:3000
npm run lint      # revisa el código con ESLint
```

La base de datos `aroundb` se crea automáticamente al conectar y guardar el primer documento.

## Autorización temporal

En `src/app.ts` hay un middleware que asigna `req.user._id` con el `_id` de un usuario de prueba. Es una solución temporal hasta que se implemente la autenticación.

Cuando ejecutes el proyecto en tu computadora:

1. Arranca MongoDB y el servidor (`npm run dev`).
2. Crea un usuario de prueba con `POST /users` (Postman o similar), por ejemplo:

```json
{
  "name": "Test User",
  "about": "About the test user",
  "avatar": "https://images.unsplash.com/photo-1504826260979-242151ee45b7"
}
```

3. Copia el `_id` que devuelve la API (o el que ves en MongoDB Compass, en la base `aroundb`, colección `users`) y pégalo en el middleware de `src/app.ts`.
