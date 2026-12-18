import { mockApi } from '../mocks/api'
import { authApi } from './auth'
import { jargonApi } from './jargon'
import { mockUsersApi } from './mockUsers'
import { usersApi } from './users'

const httpApi = { ...authApi, ...jargonApi, ...usersApi }

export type Api = typeof httpApi

export const usingMock = import.meta.env.VITE_API_MODE === 'mock'

const mockAdapter: Api = { ...mockApi, ...mockUsersApi, restore: async () => null, hasStoredSession: () => false }

export const api: Api = usingMock ? mockAdapter : httpApi

export { errorMessage, isApiError, splitErrors } from './errors'
export { onSessionExpired } from './session'
export type * from './types'
