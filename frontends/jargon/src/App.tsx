import { createContext, useContext, useState, type ReactNode } from 'react'
import { BrowserRouter, Navigate, NavLink, Route, Routes } from 'react-router'
import { mockApi, type UserDto } from './mocks/api'
import { Button } from './components/ui'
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
      <header className="app-header">
        <div className="app-header__brand">Jargon</div>
        <nav className="app-header__nav">
          <NavLink to="/" end>Recherche</NavLink>
          <NavLink to="/glossary">Glossaire A–Z</NavLink>
          <NavLink to="/propose">Proposer un terme</NavLink>
          <NavLink to="/mine">Mes contributions</NavLink>
          <NavLink to="/moderation">Modération</NavLink>
          {user.role === 'ADMIN' && <NavLink to="/missing">Manques</NavLink>}
        </nav>
        <div className="app-header__user">
          <span className="app-header__name">{user.displayName}</span>
          {user.role === 'ADMIN' && <span className="badge badge--accent">admin</span>}
          <Button variant="ghost" size="small" onClick={logout}>Déconnexion</Button>
        </div>
      </header>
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
