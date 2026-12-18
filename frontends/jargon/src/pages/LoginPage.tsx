import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../App'
import { api, errorMessage, usingMock } from '../api'
import { DemoAccounts, LoginForm, type LoginFormValues } from '../components/auth'
import { AuthLayout } from '../components/layout'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [prefill, setPrefill] = useState<LoginFormValues>({ email: '', password: '' })
  const [formKey, setFormKey] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const accounts = api.demoAccounts()

  async function signIn({ email, password }: LoginFormValues) {
    setError(null)
    try {
      const res = await api.login(email, password)
      login(res.user)
      navigate('/', { replace: true })
    } catch (e) {
      setError(errorMessage(e))
    }
  }

  return (
    <AuthLayout title="Jargon" subtitle="Le glossaire collectif des acronymes">
      <LoginForm key={formKey} initialValues={prefill} error={error} onSubmit={signIn} />

      <DemoAccounts
        accounts={accounts}
        footnote={usingMock ? 'Données en mémoire : elles sont réinitialisées à chaque rechargement de la page.' : 'Comptes créés par le script de démonstration (npm run seed).'}
        onUse={(a) => {
          setPrefill({ email: a.email, password: a.password })
          setFormKey((k) => k + 1)
        }}
      />
    </AuthLayout>
  )
}
