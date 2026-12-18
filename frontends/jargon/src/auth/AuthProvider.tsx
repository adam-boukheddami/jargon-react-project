import { useEffect, useState, type ReactNode } from 'react'
import { api, onSessionExpired, type UserDto } from '../api'
import { AuthContext, type AuthContextValue } from './AuthContext'

const EXPIRED_NOTICE = 'Votre session a expiré. Reconnectez-vous pour continuer.'

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserDto | null>(null)
  const [restoring, setRestoring] = useState(api.hasStoredSession)
  const [notice, setNotice] = useState<string | null>(null)

  useEffect(
    () =>
      onSessionExpired(() => {
        setUser(null)
        setNotice(EXPIRED_NOTICE)
      }),
    [],
  )

  useEffect(() => {
    if (!restoring) return
    let stale = false
    api
      .restore()
      .then((restored) => { if (!stale) setUser(restored) })
      .catch(() => undefined)
      .finally(() => { if (!stale) setRestoring(false) })
    return () => {
      stale = true
    }
  }, [restoring])

  const value: AuthContextValue = {
    user,
    restoring,
    notice,
    login: (loggedIn) => {
      setNotice(null)
      setUser(loggedIn)
    },
    logout: () => {
      api.logout()
      setUser(null)
    },
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
