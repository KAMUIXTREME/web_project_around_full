// Peticiones a la API de autenticación de TripleTen: registro, inicio de
// sesión y comprobación del token. Las tarjetas y el perfil siguen yendo a
// la API propia (utils/api.ts).
export const BASE_URL = "https://se-register-api.en.tripleten-services.com/v1";

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface AuthUser {
  _id: string;
  email: string;
}

interface AuthUserResponse {
  data: AuthUser;
}

interface SigninResponse {
  token: string;
}

// Devuelve el JSON si la respuesta es correcta; si no, lanza un error con el
// mensaje del servidor (o el código de estado) para que App lo maneje.
async function checkResponse<T>(response: Response): Promise<T> {
  if (response.ok) {
    return (await response.json()) as T;
  }

  const errorBody = (await response.json().catch(() => ({}))) as {
    message?: string;
    error?: string;
  };
  throw new Error(
    errorBody.message ?? errorBody.error ?? `Error: ${response.status}`
  );
}

// POST /signup: crea el usuario. No devuelve token.
export async function register(credentials: AuthCredentials): Promise<AuthUser> {
  const response = await fetch(`${BASE_URL}/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
  const { data } = await checkResponse<AuthUserResponse>(response);
  return data;
}

// POST /signin: devuelve el JWT del usuario.
export async function authorize(credentials: AuthCredentials): Promise<string> {
  const response = await fetch(`${BASE_URL}/signin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
  const { token } = await checkResponse<SigninResponse>(response);
  return token;
}

// GET /users/me: comprueba el token y devuelve el email del usuario.
// Es la única petición que lleva el encabezado Authorization.
export async function checkToken(token: string): Promise<AuthUser> {
  const response = await fetch(`${BASE_URL}/users/me`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  const { data } = await checkResponse<AuthUserResponse>(response);
  return data;
}
