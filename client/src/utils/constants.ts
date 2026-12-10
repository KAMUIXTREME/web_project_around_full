// La dirección de la API cambia entre tu máquina y el despliegue, así que
// Vite la lee de VITE_API_URL (client/.env o las variables de Vercel).
export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";
