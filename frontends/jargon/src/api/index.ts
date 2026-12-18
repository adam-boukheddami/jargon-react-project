import { mockApi } from '../mocks/api'
import { authApi } from './auth'
import { jargonApi } from './jargon'

const httpApi = { ...authApi, ...jargonApi }

export type Api = typeof httpApi

export const api: Api = import.meta.env.VITE_API_MODE === 'mock' ? mockApi : httpApi

export const usingMock = import.meta.env.VITE_API_MODE === 'mock'

export { errorMessage, isApiError } from './errors'
export type * from './types'
