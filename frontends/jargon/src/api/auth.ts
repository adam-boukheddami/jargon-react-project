import { DEMO_ACCOUNTS } from './demoAccounts'
import { request, setAccessToken } from './http'
import type { DemoAccount, TokenResponse, UserDto } from './types'

async function login(email: string, password: string): Promise<TokenResponse> {
  const res = await request<TokenResponse>('POST', '/api/auth/login', { body: { email, password } })
  setAccessToken(res.accessToken)
  return res
}

function me(): Promise<UserDto> {
  return request('GET', '/api/auth/me')
}

function logout(): void {
  setAccessToken(null)
}

function demoAccounts(): DemoAccount[] {
  return DEMO_ACCOUNTS
}

export const authApi = { login, me, logout, demoAccounts }
