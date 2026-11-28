
import axios from 'axios'
import { API_URL } from '../config/env'
import { getSession } from './auth'

// Instancia de Axios para las consultas que requieren autenticación.
export const api = axios.create({
  baseURL: API_URL,
})

// Antes de cada petición, incorporamos el token de la sesión actual.
api.interceptors.request.use((config) => {
  const token = getSession()

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})
