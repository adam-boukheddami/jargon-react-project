import { useState, type FormEvent } from 'react'
import type { Role, UserDto } from '../../../api/types'
import { Alert, Button, CheckboxField, Row, SelectField, TextField } from '../../ui'
import styles from './UserForm.module.scss'

export interface UserFormValues {
  email: string
  displayName: string
  password: string
  role: Role
  enabled: boolean
}

export type UserFormErrors = Partial<Record<keyof UserFormValues, string>>

export interface UserFormProps {
  user?: UserDto
  self?: boolean
  error?: string | null
  fieldErrors?: UserFormErrors
  onSubmit: (values: UserFormValues) => Promise<void>
  onCancel: () => void
}

export default function UserForm({ user, self = false, error, fieldErrors = {}, onSubmit, onCancel }: UserFormProps) {
  const [values, setValues] = useState<UserFormValues>({
    email: user?.email ?? '',
    displayName: user?.displayName ?? '',
    password: '',
    role: user?.role ?? 'USER',
    enabled: user?.enabled ?? true,
  })
  const [pending, setPending] = useState(false)
  const creating = user === undefined
  const selfHint = self ? 'Vous ne pouvez pas retirer vos propres droits.' : undefined

  async function submit(event: FormEvent) {
    event.preventDefault()
    setPending(true)
    try {
      await onSubmit(values)
    } finally {
      setPending(false)
    }
  }

  return (
    <form className={styles.form} onSubmit={submit}>
      {error && <Alert variant="error">{error}</Alert>}
      <TextField label="Nom affiché" value={values.displayName} onChange={(e) => setValues({ ...values, displayName: e.target.value })} error={fieldErrors.displayName} required maxLength={100} autoFocus />
      <TextField label="Email" type="email" value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} error={fieldErrors.email} required maxLength={255} />
      {creating && (
        <TextField label="Mot de passe initial" type="password" value={values.password} onChange={(e) => setValues({ ...values, password: e.target.value })} error={fieldErrors.password} hint="8 caractères minimum" required minLength={8} maxLength={100} autoComplete="new-password" />
      )}
      <SelectField label="Rôle" value={values.role} onChange={(e) => setValues({ ...values, role: e.target.value as Role })} error={fieldErrors.role} hint={selfHint} disabled={self}>
        <option value="USER">Utilisateur</option>
        <option value="ADMIN">Administrateur</option>
      </SelectField>
      {!creating && (
        <CheckboxField label="Compte actif" checked={values.enabled} onChange={(e) => setValues({ ...values, enabled: e.target.checked })} hint={self ? selfHint : 'Un compte désactivé ne peut plus se connecter.'} disabled={self} />
      )}
      <Row justify="between">
        <Button onClick={onCancel}>Annuler</Button>
        <Button variant="primary" type="submit" disabled={pending}>{pending ? 'Enregistrement…' : creating ? 'Créer' : 'Enregistrer'}</Button>
      </Row>
    </form>
  )
}
