import { useEffect, useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router'
import { mockApi, type ApiError, type TermDto } from '../mocks/api'
import { DefinitionCard } from '../components/term'
import DefinitionForm from '../components/DefinitionForm'
import { Alert, Loading } from '../components/ui'

export default function TermPage() {
  const { id = '' } = useParams()
  const [term, setTerm] = useState<TermDto | null>(null)
  const [text, setText] = useState('')
  const [example, setExample] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [reload, setReload] = useState(0)

  useEffect(() => {
    let stale = false
    mockApi.getTerm(id)
      .then((t) => { if (!stale) setTerm(t) })
      .catch((e: ApiError) => { if (!stale) setError(e.message) })
    return () => { stale = true }
  }, [id, reload])

  async function toggle(defId: string, voted: boolean) {
    setError(null)
    try {
      await (voted ? mockApi.unvote(defId) : mockApi.vote(defId))
      setReload((n) => n + 1)
    } catch (e) {
      setError((e as ApiError).message)
    }
  }

  async function propose(event: FormEvent) {
    event.preventDefault()
    setError(null)
    try {
      await mockApi.proposeDefinition(id, text, example)
      setText('')
      setExample('')
      setMessage('Définition envoyée en modération.')
    } catch (e) {
      const err = e as ApiError
      setError(err.fields ? Object.values(err.fields).join(' · ') : err.message)
    }
  }

  if (!term) return error ? <Alert variant="error">{error}</Alert> : <Loading />

  return (
    <div className="narrow-page stack">
      <Link to="/glossary" className="small">← Glossaire</Link>
      <h1 className="term-title">{term.term}{term.expansion && <span className="term-title__expansion">{term.expansion}</span>}</h1>
      {term.teamOfOrigin && <span className="small muted">Origine : {term.teamOfOrigin}</span>}
      {message && <Alert variant="success">{message}</Alert>}
      {error && <Alert variant="error">{error}</Alert>}
      <ol className="definitions">
        {term.definitions.map((d) => (
          <DefinitionCard key={d.id} definition={d} onToggleVote={() => toggle(d.id, d.votedByMe)} />
        ))}
      </ol>
      {term.related.length > 0 && (
        <p>Voir aussi : {term.related.map((r, i) => <span key={r.id}>{i > 0 && ', '}<Link to={`/terms/${r.id}`}>{r.term}</Link></span>)}</p>
      )}
      <DefinitionForm text={text} example={example} onChangeText={setText} onChangeInput={setExample} onSubmit={propose}></DefinitionForm>
    </div>
  )
}
