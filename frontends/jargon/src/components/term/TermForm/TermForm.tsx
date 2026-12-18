import { useState, type FormEvent } from 'react'
import type { TermRequest, TermSummary } from '../../../mocks/api'
import { Alert, Button, Card, SelectField, Text, TextAreaField, TextField } from '../../ui'
import styles from './TermForm.module.scss'

export interface TermFormProps {
  initialTerm?: string
  relatedOptions: TermSummary[]
  error?: string | null
  onSubmit: (values: TermRequest) => void
}

export default function TermForm({ initialTerm = '', relatedOptions, error, onSubmit }: TermFormProps) {
  const [form, setForm] = useState<TermRequest>({ term: initialTerm, expansion: '', teamOfOrigin: '', definition: '', example: '', relatedTermIds: [] })

  function submit(event: FormEvent) {
    event.preventDefault()
    onSubmit(form)
  }

  return (
    <Card as="form" gap="normal" onSubmit={submit}>
      <h1>Proposer un terme</h1>
      {error && <Alert variant="error">{error}</Alert>}
      <div className={styles.grid}>
        <TextField label="Terme" value={form.term} onChange={(e) => setForm({ ...form, term: e.target.value })} required maxLength={60} />
        <TextField label="Forme développée" value={form.expansion} onChange={(e) => setForm({ ...form, expansion: e.target.value })} maxLength={200} />
        <TextField label="Équipe d'origine" value={form.teamOfOrigin} onChange={(e) => setForm({ ...form, teamOfOrigin: e.target.value })} maxLength={60} />
      </div>
      <TextAreaField label="Définition" rows={3} value={form.definition} onChange={(e) => setForm({ ...form, definition: e.target.value })} required maxLength={2000} />
      <TextField label="Exemple d'usage" value={form.example} onChange={(e) => setForm({ ...form, example: e.target.value })} maxLength={500} />
      <SelectField label="Termes liés" multiple value={form.relatedTermIds} onChange={(e) => setForm({ ...form, relatedTermIds: [...e.target.selectedOptions].map((o) => o.value) })} size={5}>
        {relatedOptions.map((t) => <option key={t.id} value={t.id}>{t.term}</option>)}
      </SelectField>
      <Text tone="muted" size="small">Votre proposition sera publiée après validation par un modérateur.</Text>
      <Button variant="primary" type="submit">Proposer</Button>
    </Card>
  )
}
