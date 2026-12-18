import type { ReactNode } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { AuthProvider, RequireAuth, useAuth } from './auth'
import { Loading } from './components/ui'
import { AppLayout, AuthLayout } from './components/layout'
import GlossaryPage from './pages/GlossaryPage'
import LoginPage from './pages/LoginPage'
import MinePage from './pages/MinePage'
import MissingPage from './pages/MissingPage'
import ModerationPage from './pages/ModerationPage'
import ProposePage from './pages/ProposePage'
import SearchPage from './pages/SearchPage'
import TermPage from './pages/TermPage'
import UsersPage from './pages/UsersPage'

function Layout({ children }: { children: ReactNode }) {
  const { user, restoring, logout } = useAuth()
  if (restoring) {
    return (
      <AuthLayout title="Jargon" subtitle="Le glossaire collectif des acronymes">
        <Loading label="Restauration de la session…" />
      </AuthLayout>
    )
  }
  if (!user) return <>{children}</>
  return (
    <AppLayout user={user} onLogout={logout}>{children}</AppLayout>
  )
}

function AppRoutes() {
  const { user } = useAuth()
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<RequireAuth><SearchPage /></RequireAuth>} />
      <Route path="/glossary" element={<RequireAuth><GlossaryPage /></RequireAuth>} />
      <Route path="/terms/:id" element={<RequireAuth><TermPage /></RequireAuth>} />
      <Route path="/propose" element={<RequireAuth><ProposePage /></RequireAuth>} />
      <Route path="/mine" element={<RequireAuth><MinePage /></RequireAuth>} />
      <Route path="/moderation" element={<RequireAuth><ModerationPage /></RequireAuth>} />
      <Route path="/missing" element={<RequireAuth admin><MissingPage /></RequireAuth>} />
      <Route path="/users" element={<RequireAuth admin><UsersPage /></RequireAuth>} />
      <Route path="*" element={<Navigate to={user ? '/' : '/login'} replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Layout>
          <AppRoutes />
        </Layout>
      </BrowserRouter>
    </AuthProvider>
  )
}
