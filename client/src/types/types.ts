import type { ReactNode } from "react";

// Única fuente de verdad de los tipos del proyecto.

// Datos del usuario tal como los devuelve la API (/users/me).
export interface UserData {
  _id: string;
  name: string;
  about: string;
  avatar: string;
}

// Datos de una tarjeta tal como los devuelve la API (/cards).
// `owner` es el _id del usuario que la creó; `isLiked` lo calcula el servidor.
export interface CardData {
  _id: string;
  name: string;
  link: string;
  owner: string;
  createdAt: string;
  isLiked: boolean;
}

// Configuración de la ventana emergente abierta. La de la imagen no tiene
// título; `isConfirmation` aplica el estilo de la ventana "¿Estás seguro?".
export interface PopupConfig {
  title?: string;
  children: ReactNode;
  isConfirmation?: boolean;
}

// Datos que envían los formularios a la API.
export interface UserFormData {
  name: string;
  about: string;
}

export interface AvatarFormData {
  avatar: string;
}

export interface CardFormData {
  name: string;
  link: string;
}

// Valor que App comparte a través de CurrentUserContext.Provider.
export interface CurrentUserContextType {
  currentUser: UserData | null;
  isLoading: boolean;
  handleUpdateUser: (data: UserFormData) => Promise<void>;
  handleUpdateAvatar: (data: AvatarFormData) => Promise<void>;
  handleAddPlaceSubmit: (data: CardFormData) => Promise<void>;
}
