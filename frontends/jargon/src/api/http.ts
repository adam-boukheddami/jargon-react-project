import { apiError, isApiError } from './errors'

const BASE_URL = import.meta.env.VITE_API_URL ?? ''
const TIMEOUT_MS = 70_000

type Method = 'GET' | 'POST' | 'PUT' | 'DELETE'
type Query = Record<string, string | number | undefined>

interface RequestOptions {
  query?: Query
  body?: unknown
}

let accessToken: string | null = null

export function setAccessToken(token: string | null): void {
  accessToken = token
}

function url(path: string, query?: Query): string {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== '') params.set(key, String(value))
  }
  const search = params.toString()
  return `${BASE_URL}${path}${search ? `?${search}` : ''}`
}

async function send(method: Method, path: string, { query, body }: RequestOptions): Promise<Response> {
  const headers: Record<string, string> = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`
  try {
    return await fetch(url(path, query), {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
  } catch (e) {
    if (e instanceof DOMException && e.name === 'TimeoutError') {
      throw apiError(0, 'TIMEOUT', 'Le serveur met trop de temps à répondre.', path)
    }
    throw apiError(0, 'NETWORK_ERROR', 'Impossible de joindre le serveur.', path)
  }
}

function json(text: string): unknown {
  try {
    return text ? JSON.parse(text) : undefined
  } catch {
    return undefined
  }
}

async function parse<T>(response: Response, path: string): Promise<T> {
  const data = json(await response.text())
  if (response.ok) return data as T
  if (isApiError(data)) throw data
  throw apiError(response.status, 'HTTP_ERROR', `Erreur ${response.status}`, path)
}

export async function request<T>(method: Method, path: string, options: RequestOptions = {}): Promise<T> {
  return parse<T>(await send(method, path, options), path)
}
