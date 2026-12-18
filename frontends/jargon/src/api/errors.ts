import type { ApiError } from './types'

export function isApiError(e: unknown): e is ApiError {
  return typeof e === 'object' && e !== null && 'status' in e && 'code' in e && 'message' in e
}

export function apiError(status: number, code: string, message: string, path: string): ApiError {
  return { timestamp: new Date().toISOString(), status, code, message, path }
}

export function errorMessage(e: unknown): string {
  if (!isApiError(e)) return 'Une erreur inattendue est survenue.'
  return e.fields ? Object.values(e.fields).join(' · ') : e.message
}
