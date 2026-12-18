import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../App'
import { mockApi, type ApiError } from '../mocks/api'
import { DemoAccounts, LoginForm, type LoginFormValues } from '../components/auth'
import { Card } from '../components/ui'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [prefill, setPrefill] = useState<LoginFormValues>({ email: '', password: '' })
  const [formKey, setFormKey] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const accounts = mockApi.demoAccounts()

  async function signIn({ email, password }: LoginFormValues) {
    setError(null)
    try {
      const res = await mockApi.login(email, password)
      login(res.user)
      navigate('/', { replace: true })
    } catch (e) {
      setError((e as ApiError).message)
    }
  }

  return (
    <div className="login">
      <div className="login__card">
        <Card gap="normal">
          <h1 className="login__title">Jargon</h1>
          <p className="muted">Le glossaire collectif des acronymes</p>

          <LoginForm key={formKey} initialValues={prefill} error={error} onSubmit={signIn} />

          <DemoAccounts
            accounts={accounts}
            onUse={(a) => {
              setPrefill({ email: a.email, password: a.password })
              setFormKey((k) => k + 1)
            }}
          />
        </Card>
      </div>
    </div>
  )
}
