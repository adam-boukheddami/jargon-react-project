import { users, type MockUser } from '../mocks/data'
import { apiError } from './errors'
import type { ApiError, CreateUserRequest, Page, UpdateUserRequest, UserDto } from './types'
import type { usersApi } from './users'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function delay(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 200 + Math.floor(Math.random() * 300)))
}

function toDto({ id, email, displayName, role, enabled }: MockUser): UserDto {
  return { id, email, displayName, role, enabled }
}

function find(id: string): MockUser {
  const user = users.find((u) => u.id === id)
  if (!user) throw apiError(404, 'NOT_FOUND', 'Utilisateur introuvable', `/api/users/${id}`)
  return user
}

function validate(path: string, { email, displayName }: { email: string; displayName: string }, password?: string): void {
  const fields: Record<string, string> = {}
  if (!EMAIL.test(email)) fields.email = 'doit être une adresse électronique syntaxiquement correcte'
  if (!displayName.trim()) fields.displayName = 'ne doit pas être vide'
  if (password !== undefined && (password.length < 8 || password.length > 100)) fields.password = 'la taille doit être comprise entre 8 et 100'
  if (Object.keys(fields).length > 0) {
    const error: ApiError = { ...apiError(400, 'VALIDATION_ERROR', 'Données invalides', path), fields }
    throw error
  }
}

function ensureUniqueEmail(path: string, email: string, exceptId?: string): void {
  if (users.some((u) => u.email === email && u.id !== exceptId)) {
    throw apiError(409, 'EMAIL_ALREADY_USED', 'Cet email est déjà utilisé', path)
  }
}

function ensureAnotherActiveAdmin(path: string, excludedId: string): void {
  if (!users.some((u) => u.role === 'ADMIN' && u.enabled && u.id !== excludedId)) {
    throw apiError(409, 'LAST_ADMIN_REQUIRED', "L'application doit conserver au moins un administrateur actif", path)
  }
}

async function listUsers(page = 0, size = 20, search = ''): Promise<Page<UserDto>> {
  await delay()
  const q = search.trim().toLowerCase()
  const all = users
    .filter((u) => !q || u.email.includes(q) || u.displayName.toLowerCase().includes(q))
    .sort((a, b) => a.displayName.localeCompare(b.displayName))
    .map(toDto)
  return { content: all.slice(page * size, page * size + size), page, size, totalElements: all.length, totalPages: Math.ceil(all.length / size) }
}

async function getUser(id: string): Promise<UserDto> {
  await delay()
  return toDto(find(id))
}

async function createUser(req: CreateUserRequest): Promise<UserDto> {
  await delay()
  const path = '/api/users'
  validate(path, req, req.password)
  const email = req.email.trim().toLowerCase()
  ensureUniqueEmail(path, email)
  const user: MockUser = { id: crypto.randomUUID(), email, password: req.password, displayName: req.displayName.trim(), role: req.role, enabled: true }
  users.push(user)
  return toDto(user)
}

async function updateUser(id: string, req: UpdateUserRequest): Promise<UserDto> {
  await delay()
  const path = `/api/users/${id}`
  const user = find(id)
  validate(path, req)
  const email = req.email.trim().toLowerCase()
  ensureUniqueEmail(path, email, id)
  if (user.role === 'ADMIN' && user.enabled && (req.role !== 'ADMIN' || !req.enabled)) ensureAnotherActiveAdmin(path, id)
  Object.assign(user, { email, displayName: req.displayName.trim(), role: req.role, enabled: req.enabled })
  return toDto(user)
}

async function deleteUser(id: string): Promise<void> {
  await delay()
  const path = `/api/users/${id}`
  const user = find(id)
  if (user.role === 'ADMIN' && user.enabled) ensureAnotherActiveAdmin(path, id)
  users.splice(users.indexOf(user), 1)
}

export const mockUsersApi: typeof usersApi = { listUsers, getUser, createUser, updateUser, deleteUser }
