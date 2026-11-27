import { useEffect, useState } from 'react'
import { mockApi, type ApiError, type ContributionDto } from '../mocks/api'

export default function ModerationPage() {
  const [allowed, setAllowed] = useState<boolean | null>(null)
  const [list, setList] = useState<ContributionDto[]>([])
  const [reasons, setReasons] = useState<Record<string, string>>({})
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [reload, setReload] = useState(0)

  useEffect(() => {
    mockApi.myRoles().then((r) => {
      setAllowed(r.includes('MODERATOR'))
      if (r.includes('MODERATOR')) mockApi.moderation().then(setList).catch((e: ApiError) => setError(e.message))
    }).catch(() => setAllowed(false))
  }, [reload])

  async function run(action: () => Promise<ContributionDto>) {
    setError(null)
    setMessage(null)
    try {
      const c = await action()
      setMessage(`« ${c.term} » : ${c.status === 'PUBLISHED' ? 'publié' : 'refusé'}.`)
      setReload((n) => n + 1)
    } catch (e) {
      const err = e as ApiError
      setError(err.fields ? Object.values(err.fields).join(' · ') : err.message)
    }
  }

  if (allowed === null) return <div className="loading">Chargement…</div>
  if (!allowed) return <div className="alert alert--error">Réservé aux modérateurs.</div>

  return (
    <div className="narrow-page stack">
      <h1>Modération</h1>
      {message && <div className="alert alert--success">{message}</div>}
      {error && <div className="alert alert--error">{error}</div>}
      {list.length === 0 && <div className="empty">Rien à modérer.</div>}
      {list.map((c) => (
        <div key={c.id} className="card stack stack--small">
          <div className="row row--between">
            <span><strong>{c.term}</strong>{c.expansion && ` — ${c.expansion}`}</span>
            <span className="badge">{c.kind === 'TERM' ? 'Nouveau terme' : 'Nouvelle définition'}</span>
          </div>
          <p>{c.text}</p>
          {c.example && <p className="example">« {c.example} »</p>}
          <span className="small muted">Proposé par {c.authorName}</span>
          <div className="row row--wrap">
            <button className="btn btn--primary btn--small" onClick={() => run(() => mockApi.approve(c.id))}>Publier</button>
            <input className="grow" placeholder="Motif du refus" value={reasons[c.id] ?? ''} onChange={(e) => setReasons({ ...reasons, [c.id]: e.target.value })} aria-label="Motif du refus" />
            <button className="btn btn--danger btn--small" onClick={() => run(() => mockApi.reject(c.id, reasons[c.id] ?? ''))}>Refuser</button>
          </div>
        </div>
      ))}
    </div>
  )
}
