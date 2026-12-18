import { DEMO_ACCOUNTS } from './demoAccounts'
import { isApiError } from './errors'
import { request } from './http'
import { clearTokens, hasStoredSession, saveTokens } from './session'
import type { DemoAccount, TokenResponse, UserDto } from './types'

async function login(email: string, password: string): Promise<TokenResponse> {
  const res = await request<TokenResponse>('POST', '/api/auth/login', { body: { email, password }, anonymous: true })
  saveTokens(res)
  return res
}

function me(): Promise<UserDto> {
  return request('GET', '/api/auth/me')
}

async function restore(): Promise<UserDto | null> {
  if (!hasStoredSession()) return null
  try {
    return await me()
  } catch (e) {
    if (isApiError(e) && e.status === 401) return null
    throw e
  }
}

function logout(): void {
  clearTokens()
}

function demoAccounts(): DemoAccount[] {
  return DEMO_ACCOUNTS
}

export const authApi = { login, me, restore, hasStoredSession, logout, demoAccounts }
