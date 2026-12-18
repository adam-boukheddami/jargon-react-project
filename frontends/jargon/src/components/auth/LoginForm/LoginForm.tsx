import { useState, type FormEvent } from 'react'
import { Alert, Button, TextField } from '../../ui'
import styles from './LoginForm.module.scss'

export interface LoginFormValues {
  email: string
  password: string
}

export interface LoginFormProps {
  initialValues?: LoginFormValues
  error?: string | null
  onSubmit: (values: LoginFormValues) => Promise<void>
}

export default function LoginForm({ initialValues = { email: '', password: '' }, error, onSubmit }: LoginFormProps) {
  const [email, setEmail] = useState(initialValues.email)
  const [password, setPassword] = useState(initialValues.password)
  const [pending, setPending] = useState(false)

  async function submit(event: FormEvent) {
    event.preventDefault()
    setPending(true)
    try {
      await onSubmit({ email, password })
    } finally {
      setPending(false)
    }
  }

  return (
    <>
      {error && <Alert variant="error">{error}</Alert>}

      <form className={styles.form} onSubmit={submit}>
        <TextField label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus />
        <TextField label="Mot de passe" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoFocus />

        <Button variant="primary" type="submit" disabled={pending}>
          {pending ? 'Connexion…' : 'Se connecter'}
        </Button>
      </form>
    </>
  )
}
