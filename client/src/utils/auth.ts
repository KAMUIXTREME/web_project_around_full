// Registro e inicio de sesión contra la API propia. Son las dos únicas
// peticiones que no llevan token: justamente son las que lo entregan.
import type { UserData } from "../types/types";
import { API_URL } from "./constants";

export interface AuthCredentials {
  email: string;
  password: string;
}

interface SigninResponse {
  token: string;
  user: UserData;
}

// Devuelve el JSON si la respuesta es correcta; si no, lanza un error con el
// mensaje del servidor (o el código de estado) para que App lo maneje.
async function checkResponse<T>(response: Response): Promise<T> {
  if (response.ok) {
    return (await response.json()) as T;
  }

  const errorBody = (await response.json().catch(() => ({}))) as {
    message?: string;
  };
  throw new Error(errorBody.message ?? `Error: ${response.status}`);
}

// POST /signup: crea la cuenta y devuelve sus datos (sin token).
export async function register(credentials: AuthCredentials): Promise<UserData> {
  const response = await fetch(`${API_URL}/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
  return checkResponse<UserData>(response);
}

// POST /signin: devuelve el JWT y los datos de la cuenta.
export async function authorize(
  credentials: AuthCredentials
): Promise<SigninResponse> {
  const response = await fetch(`${API_URL}/signin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
  return checkResponse<SigninResponse>(response);
}
