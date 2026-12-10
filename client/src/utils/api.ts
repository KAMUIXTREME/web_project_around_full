import type {
  AvatarFormData,
  CardData,
  CardFormData,
  UserData,
  UserFormData,
} from "../types/types";

interface ApiOptions {
  baseUrl: string;
  headers: Record<string, string>;
}

// Encapsula toda la comunicación con la API propia de "Alrededor de los EE. UU.".
class Api {
  private readonly baseUrl: string;
  private readonly headers: Record<string, string>;

  constructor(options: ApiOptions) {
    this.baseUrl = options.baseUrl;
    this.headers = options.headers;
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: this.headers,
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
// Ahora apunta a la API propia de Express. Ya no hay token fijo: el servidor
// identifica al usuario con su middleware temporal (req.user).
export const api = new Api({
  baseUrl: "http://localhost:3001",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
