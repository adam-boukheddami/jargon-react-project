import { createContext, useContext, useState, type ReactNode } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { mockApi, type UserDto } from './mocks/api'
import { AppHeader } from './components/layout'
import GlossaryPage from './pages/GlossaryPage'
import LoginPage from './pages/LoginPage'
import MinePage from './pages/MinePage'
import MissingPage from './pages/MissingPage'
import ModerationPage from './pages/ModerationPage'
import ProposePage from './pages/ProposePage'
import SearchPage from './pages/SearchPage'
import TermPage from './pages/TermPage'

// Utilisateur connecté : gardé en mémoire (état React), jamais dans localStorage.
interface AuthContextValue {
  user: UserDto | null
  login: (user: UserDto) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  login: () => undefined,
  logout: () => undefined,
})

export function useAuth(): AuthContextValue {
  return useContext(AuthContext)
}

/** Utilisateur connecté, garanti non nul dans les pages protégées. */
export function useUser(): UserDto {
  const { user } = useAuth()
  if (!user) throw new Error('Page protégée rendue sans utilisateur connecté')
  return user
}

function RequireAuth({ children, admin = false }: { children: ReactNode; admin?: boolean }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (admin && user.role !== 'ADMIN') return <Navigate to="/" replace />
  return <>{children}</>
}

function Layout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth()
  if (!user) return <>{children}</>
  return (
    <div className="app">
      <AppHeader user={user} onLogout={logout} />
      <main className="app-main">{children}</main>
    </div>
  )
}

export default function App() {
  const [user, setUser] = useState<UserDto | null>(null)
  const value: AuthContextValue = {
    user,
    login: setUser,
    logout: () => {
      mockApi.logout()
      setUser(null)
    },
  }
  return (
    <AuthContext.Provider value={value}>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/login" element={user ? <Navigate to="/" replace /> : <LoginPage />} />
            <Route path="/" element={<RequireAuth><SearchPage /></RequireAuth>} />
            <Route path="/glossary" element={<RequireAuth><GlossaryPage /></RequireAuth>} />
            <Route path="/terms/:id" element={<RequireAuth><TermPage /></RequireAuth>} />
            <Route path="/propose" element={<RequireAuth><ProposePage /></RequireAuth>} />
            <Route path="/mine" element={<RequireAuth><MinePage /></RequireAuth>} />
            <Route path="/moderation" element={<RequireAuth><ModerationPage /></RequireAuth>} />
            <Route path="/missing" element={<RequireAuth admin><MissingPage /></RequireAuth>} />
            <Route path="*" element={<Navigate to={user ? '/' : '/login'} replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AuthContext.Provider>
  )
}
