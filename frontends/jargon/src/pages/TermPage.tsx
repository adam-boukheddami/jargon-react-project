import { useEffect, useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router'
import { mockApi, type ApiError, type TermDto } from '../mocks/api'

export default function TermPage() {
  const { id = '' } = useParams()
  const [term, setTerm] = useState<TermDto | null>(null)
  const [text, setText] = useState('')
  const [example, setExample] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [reload, setReload] = useState(0)

  useEffect(() => {
    mockApi.getTerm(id).then(setTerm).catch((e: ApiError) => setError(e.message))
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

  if (!term) return error ? <div className="alert alert--error">{error}</div> : <div className="loading">Chargement…</div>

  return (
    <div className="narrow-page stack">
      <Link to="/glossary" className="small">← Glossaire</Link>
      <h1 className="term-title">{term.term}{term.expansion && <span className="term-title__expansion">{term.expansion}</span>}</h1>
      {term.teamOfOrigin && <span className="small muted">Origine : {term.teamOfOrigin}</span>}
      {message && <div className="alert alert--success">{message}</div>}
      {error && <div className="alert alert--error">{error}</div>}
      <ol className="definitions">
        {term.definitions.map((d) => (
          <li key={d.id} className="card stack stack--small">
            <p>{d.text}</p>
            {d.example && <p className="example">« {d.example} »</p>}
            <div className="row row--between">
              <span className="small muted">par {d.authorName}</span>
              {d.mine ? <span className="small muted">👍 {d.helpful}</span>
                : <button className={`btn btn--small${d.votedByMe ? ' btn--primary' : ''}`} aria-pressed={d.votedByMe} onClick={() => toggle(d.id, d.votedByMe)}>👍 Utile ({d.helpful})</button>}
            </div>
          </li>
        ))}
      </ol>
      {term.related.length > 0 && (
        <p>Voir aussi : {term.related.map((r, i) => <span key={r.id}>{i > 0 && ', '}<Link to={`/terms/${r.id}`}>{r.term}</Link></span>)}</p>
      )}
      <form className="card stack" onSubmit={propose}>
        <h2>Proposer une autre définition</h2>
        <textarea rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder="Définition" aria-label="Définition" required maxLength={2000} />
        <input value={example} onChange={(e) => setExample(e.target.value)} placeholder="Exemple d'usage (facultatif)" aria-label="Exemple" />
        <button className="btn">Envoyer en modération</button>
      </form>
    </div>
  )
}
