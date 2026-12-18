import { createContext } from 'react'
import type { UserDto } from '../api'

export interface AuthContextValue {
  user: UserDto | null
  restoring: boolean
  notice: string | null
  login: (user: UserDto) => void
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue>({
  user: null,
  restoring: false,
  notice: null,
  login: () => undefined,
  logout: () => undefined,
})
