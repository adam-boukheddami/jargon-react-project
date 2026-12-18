import { request } from './http'
import type { CreateUserRequest, Page, UpdateUserRequest, UserDto } from './types'

function listUsers(page = 0, size = 20, search = ''): Promise<Page<UserDto>> {
  return request('GET', '/api/users', { query: { page, size, search } })
}

function getUser(id: string): Promise<UserDto> {
  return request('GET', `/api/users/${id}`)
}

function createUser(req: CreateUserRequest): Promise<UserDto> {
  return request('POST', '/api/users', { body: req })
}

function updateUser(id: string, req: UpdateUserRequest): Promise<UserDto> {
  return request('PUT', `/api/users/${id}`, { body: req })
}

async function deleteUser(id: string): Promise<void> {
  await request('DELETE', `/api/users/${id}`)
}

export const usersApi = { listUsers, getUser, createUser, updateUser, deleteUser }
