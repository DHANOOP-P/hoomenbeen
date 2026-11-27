import axios from 'axios'

/**
 * Shared Axios client.
 * No auth token is stored in this project. Attach one here if an existing API requires it.
 */
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || undefined,
  timeout: 15000,
  headers: { Accept: 'application/json' },
})

export const remoteApiConfigured = Boolean(import.meta.env.VITE_API_URL)
