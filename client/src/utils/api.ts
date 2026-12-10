import type {
  AvatarFormData,
  CardData,
  CardFormData,
  UserData,
  UserFormData,
} from "../types/types";
import { API_URL } from "./constants";
import { getToken } from "./token";

interface ApiOptions {
  baseUrl: string;
}

// Encapsula toda la comunicación con la API propia de "Alrededor de los EE. UU.".
class Api {
  private readonly baseUrl: string;

  constructor(options: ApiOptions) {
    this.baseUrl = options.baseUrl;
  }

  // El token se lee en cada petición, no una sola vez al crear el cliente:
  // así la primera sesión (y cada nuevo inicio de sesión) ya lo envía.
  private getHeaders(): Record<string, string> {
    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken() ?? ""}`,
    };
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: this.getHeaders(),
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }

    return (await response.json()) as T;
  }

  // --- Usuario ---

  getUserInfo(): Promise<UserData> {
    return this.request<UserData>("/users/me");
  }

  updateUserInfo(data: UserFormData): Promise<UserData> {
    return this.request<UserData>("/users/me", {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  updateAvatar(data: AvatarFormData): Promise<UserData> {
    return this.request<UserData>("/users/me/avatar", {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  // --- Tarjetas ---

  getInitialCards(): Promise<CardData[]> {
    return this.request<CardData[]>("/cards");
  }

  addCard(data: CardFormData): Promise<CardData> {
    return this.request<CardData>("/cards", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async deleteCard(cardId: string): Promise<void> {
    await this.request<unknown>(`/cards/${cardId}`, { method: "DELETE" });
  }

  addLike(cardId: string): Promise<CardData> {
    return this.request<CardData>(`/cards/${cardId}/likes`, { method: "PUT" });
  }

  removeLike(cardId: string): Promise<CardData> {
    return this.request<CardData>(`/cards/${cardId}/likes`, {
      method: "DELETE",
    });
  }
}

// Se exporta una instancia ya configurada, no la clase.
export const api = new Api({ baseUrl: API_URL });

export default api;
