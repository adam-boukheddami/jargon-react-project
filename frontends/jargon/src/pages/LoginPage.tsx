import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../App'
import { mockApi, type ApiError, type DemoAccount } from '../mocks/api'
import { Alert, Badge, Button, Card, Table, TextField, type TableColumn } from '../components/ui'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const accounts = mockApi.demoAccounts()
  const accountColumns: TableColumn<DemoAccount>[] = [
    {
      header: 'Nom',
      cell: (a) => (
        <>
          {a.displayName}
          {a.role === 'ADMIN' && <Badge variant="accent">admin</Badge>}
          {a.note && <div className="muted small">{a.note}</div>}
        </>
      ),
    },
    { header: 'Email', cell: (a) => a.email },
    { header: 'Mot de passe', cell: (a) => <code>{a.password}</code> },
    {
      header: '',
      cell: (a) => (
        <Button
          variant="ghost"
          size="small"
          onClick={() => {
            setEmail(a.email)
            setPassword(a.password)
          }}
        >
          Utiliser
        </Button>
      ),
    },
  ]

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await mockApi.login(email, password)
      login(res.user)
      navigate('/', { replace: true })
    } catch (e) {
      setError((e as ApiError).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login">
      <div className="login__card">
        <Card gap="normal">
          <h1 className="login__title">Jargon</h1>
          <p className="muted">Le glossaire collectif des acronymes</p>

          {error && <Alert variant="error">{error}</Alert>}

          <form className="stack" onSubmit={onSubmit}>

            <TextField label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus />
            <TextField label="Mot de passe" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoFocus />

            <Button variant="primary" type="submit" disabled={loading}>
              {loading ? 'Connexion…' : 'Se connecter'}
            </Button>
          </form>

          <div className="login__demo">
            <h2>Comptes de démonstration</h2>
            <Table compact columns={accountColumns} rows={accounts} rowKey={(a) => a.email} />
            <p className="muted small">Données en mémoire : elles sont réinitialisées à chaque rechargement de la page.</p>
          </div>
        </Card>
      </div>
    </div>
  )
}
