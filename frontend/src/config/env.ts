const apiUrl = import.meta.env.VITE_API_URL

if (!apiUrl) {
  throw new Error('Falta VITE_API_URL en frontend/.env. Copiá frontend/.env.example y completala.')
}

// URL base de la API, sin la barra final.
export const API_URL = apiUrl.replace(/\/+$/, '')
