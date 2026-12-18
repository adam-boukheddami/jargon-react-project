export type Role = 'ADMIN' | 'USER'

export interface UserDto {
  id: string
  email: string
  displayName: string
  role: Role
  enabled: boolean
  createdAt?: string
  updatedAt?: string
}

export interface TokenResponse {
  accessToken: string
  refreshToken: string
  expiresIn: number
  user: UserDto
}

export interface ApiError {
  timestamp: string
  status: number
  code: string
  message: string
  path: string
  fields?: Record<string, string>
}

export interface Page<T> {
  content: T[]
  page: number
  size: number
  totalElements: number
  totalPages: number
}

export interface DemoAccount {
  email: string
  password: string
  displayName: string
  role: Role
  note?: string
}

export type ContributionStatus = 'PENDING' | 'PUBLISHED' | 'REJECTED'

export interface Suggestion { id: string; term: string; expansion: string | null }
export interface TermSummary { id: string; term: string; expansion: string | null; teamOfOrigin: string | null; definitions: number }
export interface DefinitionDto { id: string; text: string; example: string | null; authorName: string; helpful: number; votedByMe: boolean; mine: boolean }
export interface TermDto { id: string; term: string; expansion: string | null; teamOfOrigin: string | null; definitions: DefinitionDto[]; related: Suggestion[] }
export interface TermRequest { term: string; expansion: string; teamOfOrigin: string; definition: string; example: string; relatedTermIds: string[] }
export interface ContributionDto { id: string; kind: 'TERM' | 'DEFINITION'; termId: string; term: string; expansion: string | null; text: string; example: string | null; authorName: string; status: ContributionStatus; reason: string | null; createdAt: string }
export interface MissingDto { query: string; hits: number; lastAt: string }

export interface CreateUserRequest { email: string; password: string; displayName: string; role: Role }
export interface UpdateUserRequest { email: string; displayName: string; role: Role; enabled: boolean }
