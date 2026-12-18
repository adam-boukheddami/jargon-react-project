import type { TokenResponse } from './types'

const STORAGE_KEY = 'jargon.refreshToken'

let accessToken: string | null = null
const expiredListeners = new Set<() => void>()

export function getAccessToken(): string | null {
  return accessToken
}

export function getRefreshToken(): string | null {
  return sessionStorage.getItem(STORAGE_KEY)
}

export function hasStoredSession(): boolean {
  return getRefreshToken() !== null
}

export function saveTokens(tokens: TokenResponse): void {
  accessToken = tokens.accessToken
  sessionStorage.setItem(STORAGE_KEY, tokens.refreshToken)
}

export function clearTokens(): void {
  accessToken = null
  sessionStorage.removeItem(STORAGE_KEY)
}

export function expireSession(): void {
  clearTokens()
  expiredListeners.forEach((listener) => listener())
}

export function onSessionExpired(listener: () => void): () => void {
  expiredListeners.add(listener)
  return () => {
    expiredListeners.delete(listener)
  }
}
