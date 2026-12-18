import { mockApi } from '../mocks/api'
import { authApi } from './auth'
import { jargonApi } from './jargon'

const httpApi = { ...authApi, ...jargonApi }

export type Api = typeof httpApi

export const usingMock = import.meta.env.VITE_API_MODE === 'mock'

const mockAdapter: Api = { ...mockApi, restore: async () => null, hasStoredSession: () => false }

export const api: Api = usingMock ? mockAdapter : httpApi

export { errorMessage, isApiError, splitErrors } from './errors'
export { onSessionExpired } from './session'
export type * from './types'
