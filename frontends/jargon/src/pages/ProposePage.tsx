import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { mockApi, type ApiError, type TermRequest, type TermSummary } from '../mocks/api'
import { Alert, Button, Card, SelectField, TextAreaField, TextField } from '../components/ui'

export default function ProposePage() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [form, setForm] = useState<TermRequest>({ term: params.get('term') ?? '', expansion: '', teamOfOrigin: '', definition: '', example: '', relatedTermIds: [] })
  const [all, setAll] = useState<TermSummary[]>([])
  const [error, setError] = useState<ApiError | null>(null)

  useEffect(() => {
    mockApi.listTerms('', '', 0, 100).then((p) => setAll(p.content)).catch(() => setAll([]))
  }, [])

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setError(null)
    try {
      await mockApi.proposeTerm(form)
      navigate('/mine')
    } catch (e) {
      setError(e as ApiError)
    }
  }

  return (
    <div className="narrow-page">
      <Card as="form" gap="normal" onSubmit={onSubmit}>
        <h1>Proposer un terme</h1>
        {error && <Alert variant="error">{error.fields ? Object.values(error.fields).join(' · ') : error.message}</Alert>}
        <div className="form-grid">
          <TextField label="Terme" value={form.term} onChange={(e) => setForm({ ...form, term: e.target.value })} required maxLength={60} />
          <TextField label="Forme développée" value={form.expansion} onChange={(e) => setForm({ ...form, expansion: e.target.value })} maxLength={200} />
          <TextField label="Équipe d'origine" value={form.teamOfOrigin} onChange={(e) => setForm({ ...form, teamOfOrigin: e.target.value })} maxLength={60} />
        </div>
        <TextAreaField label="Définition" rows={3} value={form.definition} onChange={(e) => setForm({ ...form, definition: e.target.value })} required maxLength={2000} />
        <TextField label="Exemple d'usage" value={form.example} onChange={(e) => setForm({ ...form, example: e.target.value })} maxLength={500} />
        <SelectField label="Termes liés" multiple value={form.relatedTermIds} onChange={(e) => setForm({ ...form, relatedTermIds: [...e.target.selectedOptions].map((o) => o.value) })} size={5}>
          {all.map((t) => <option key={t.id} value={t.id}>{t.term}</option>)}
        </SelectField>
        <p className="small muted">Votre proposition sera publiée après validation par un modérateur.</p>
        <Button variant="primary" type="submit">Proposer</Button>
      </Card>
    </div>
  )
}
