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

export function splitErrors<K extends string>(e: unknown, known: readonly K[]): { message: string | null; fields: Partial<Record<K, string>> } {
  if (!isApiError(e) || !e.fields) return { message: errorMessage(e), fields: {} }
  const fields: Partial<Record<K, string>> = {}
  const rest: string[] = []
  for (const [name, text] of Object.entries(e.fields)) {
    if ((known as readonly string[]).includes(name)) fields[name as K] = text
    else rest.push(text)
  }
  return { message: rest.length > 0 ? rest.join(' · ') : null, fields }
}
