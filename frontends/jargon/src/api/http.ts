import { apiError, isApiError } from './errors'
import { expireSession, getAccessToken, getRefreshToken, saveTokens } from './session'
import type { TokenResponse } from './types'

const BASE_URL = import.meta.env.VITE_API_URL ?? ''
const TIMEOUT_MS = 70_000
const REFRESH_PATH = '/api/auth/refresh'

type Method = 'GET' | 'POST' | 'PUT' | 'DELETE'
type Query = Record<string, string | number | undefined>

interface RequestOptions {
  query?: Query
  body?: unknown
  anonymous?: boolean
}

function url(path: string, query?: Query): string {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== '') params.set(key, String(value))
  }
  const search = params.toString()
  return `${BASE_URL}${path}${search ? `?${search}` : ''}`
}

async function send(method: Method, path: string, { query, body }: RequestOptions, token: string | null): Promise<Response> {
  const headers: Record<string, string> = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`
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

let refreshing: Promise<boolean> | null = null

async function refreshTokens(): Promise<boolean> {
  const refreshToken = getRefreshToken()
  if (!refreshToken) return false
  const response = await send('POST', REFRESH_PATH, { body: { refreshToken } }, null)
  if (response.status === 400 || response.status === 401) return false
  saveTokens(await parse<TokenResponse>(response, REFRESH_PATH))
  return true
}

function refreshOnce(): Promise<boolean> {
  refreshing ??= refreshTokens().finally(() => {
    refreshing = null
  })
  return refreshing
}

export async function request<T>(method: Method, path: string, options: RequestOptions = {}): Promise<T> {
  const token = options.anonymous ? null : getAccessToken()
  let response = await send(method, path, options, token)
  if (response.status === 401 && !options.anonymous) {
    const renewed = (token !== null && getAccessToken() !== token) || (await refreshOnce())
    if (!renewed) {
      expireSession()
      throw apiError(401, 'SESSION_EXPIRED', 'Votre session a expiré. Reconnectez-vous pour continuer.', path)
    }
    response = await send(method, path, options, getAccessToken())
  }
  return parse<T>(response, path)
}
