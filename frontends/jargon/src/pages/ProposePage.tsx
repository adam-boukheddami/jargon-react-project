import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { mockApi, type ApiError, type TermRequest, type TermSummary } from '../mocks/api'
import { Alert, Button, Card } from '../components/ui'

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
          <label className="field"><span>Terme</span><input value={form.term} onChange={(e) => setForm({ ...form, term: e.target.value })} required maxLength={60} /></label>
          <label className="field"><span>Forme développée</span><input value={form.expansion} onChange={(e) => setForm({ ...form, expansion: e.target.value })} maxLength={200} /></label>
          <label className="field"><span>Équipe d'origine</span><input value={form.teamOfOrigin} onChange={(e) => setForm({ ...form, teamOfOrigin: e.target.value })} maxLength={60} /></label>
        </div>
        <label className="field"><span>Définition</span><textarea rows={3} value={form.definition} onChange={(e) => setForm({ ...form, definition: e.target.value })} required maxLength={2000} /></label>
        <label className="field"><span>Exemple d'usage</span><input value={form.example} onChange={(e) => setForm({ ...form, example: e.target.value })} maxLength={500} /></label>
        <label className="field"><span>Termes liés</span>
          <select multiple value={form.relatedTermIds} onChange={(e) => setForm({ ...form, relatedTermIds: [...e.target.selectedOptions].map((o) => o.value) })} size={5}>
            {all.map((t) => <option key={t.id} value={t.id}>{t.term}</option>)}
          </select>
        </label>
        <p className="small muted">Votre proposition sera publiée après validation par un modérateur.</p>
        <Button variant="primary" type="submit">Proposer</Button>
      </Card>
    </div>
  )
}
