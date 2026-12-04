export const APP_URL = import.meta.env.VITE_APP_URL ?? 'http://localhost:5174'

export function getAppAuthUrl(mode: 'login' | 'register' = 'register'): string {
  const base = APP_URL.replace(/\/+$/, '')
  return `${base}/${mode}`
}

