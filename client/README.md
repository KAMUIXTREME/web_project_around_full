# Alrededor de los EE. UU.: front end (React)

Front end de React + TypeScript (Vite) de "Alrededor de los EE. UU.". Todas las
peticiones van a la API propia del proyecto: la dirección sale de la variable
`VITE_API_URL` (ver `.env.example`) y el token viaja en el encabezado
`Authorization` de cada petición, salvo en el registro y el inicio de sesión.

Desplegado en https://around-client-ten.vercel.app.

## Funcionalidad

- Con un token guardado, `GET /users/me` valida la sesión y trae el perfil;
  después se piden las tarjetas propias (`api.getInitialCards()`).
- **Editar perfil** (formulario controlado): los campos se rellenan con los
  datos actuales del usuario y se guardan con `handleUpdateUser`.
- **Cambiar foto de perfil** (formulario no controlado con `useRef`): se guarda
  con `handleUpdateAvatar`.
- **Nuevo lugar** (formulario controlado): `handleAddPlaceSubmit` crea la
  tarjeta en el servidor y la agrega al principio de la lista.
- **Me gusta**: el botón refleja `card.isLiked` y alterna el estado en el
  servidor.
- **Eliminar tarjeta**: solo aparece en las tarjetas propias y pide
  confirmación ("¿Estás seguro?") antes de borrar.
- Al hacer clic en la imagen de una tarjeta se abre `ImagePopup`.

### Extras

- Texto de carga en los botones ("Guardando...", "Creando...", "Eliminando...").
- Validación de formularios con la API nativa del navegador: los mensajes de
  error aparecen bajo cada campo y el botón se desactiva si el formulario no es
  válido (hook `useFormValidation`).
- Las ventanas emergentes se cierran con la "X", con la tecla Escape o haciendo
  clic en la superposición.

## Tecnologías y técnicas

- **React 19 + TypeScript** con **Vite** (puerto 3000) y **ESLint**.
- Componentes funcionales y hooks: `useState`, `useEffect`, `useContext`,
  `useRef`.
- `CurrentUserContext` (carpeta `contexts`) comparte `currentUser`,
  `isLoading` y los controladores `handleUpdateUser`, `handleUpdateAvatar` y
  `handleAddPlaceSubmit`.
- Todo el estado (`currentUser`, `cards`, `popup`, `isLoading`) y todas las
  solicitudes a la API viven en `App`.
- La clase `Api` está en `utils/api.ts`, que exporta una instancia ya
  configurada con la URL base y el token.
- Tipos estrictos en `src/types/types.ts` que reflejan las respuestas de la API
  (la carpeta `src/interfaces` solo los reexporta).
- CSS con metodología BEM.

## Estructura del proyecto

```
src/
├── components/
│   ├── App.tsx
│   ├── Header/Header.tsx
│   ├── Footer/Footer.tsx
│   └── Main/
│       ├── Main.tsx
│       └── components/
│           ├── Card/Card.tsx
│           └── Popup/
│               ├── Popup.tsx
│               ├── EditAvatar/EditAvatar.tsx
│               ├── EditProfile/EditProfile.tsx
│               ├── ImagePopup/ImagePopup.tsx
│               ├── NewCard/NewCard.tsx
│               └── RemoveCard/RemoveCard.tsx
├── contexts/CurrentUserContext.tsx
├── hooks/useFormValidation.ts
├── types/types.ts   # todos los tipos (UserData, CardData, PopupConfig, ...)
├── interfaces/      # reexportan los tipos de types/types.ts
│   ├── CardData.ts
│   ├── CurrentUserContextType.ts
│   ├── ModalData.ts
│   └── UserData.ts
├── utils/api.ts
├── blocks/      # CSS por bloque (BEM)
├── images/
├── vendor/      # fuentes y normalize.css
├── index.css
└── main.tsx
```

## Cómo ejecutar el proyecto

```
npm install
npm run dev
```

Se abrirá automáticamente en `http://localhost:3000`.

Otros comandos:

```
npm run lint      # revisa el código con ESLint
npm run build     # compila TypeScript y genera la build de producción
npm run preview   # sirve la build de producción
```
