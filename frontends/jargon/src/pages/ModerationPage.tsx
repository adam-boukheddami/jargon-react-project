import { useEffect, useState } from 'react'
import { mockApi, type ApiError, type ContributionDto } from '../mocks/api'
import ModerationCard from '../components/ModerationCard'

export default function ModerationPage() {
  const [allowed, setAllowed] = useState<boolean | null>(null)
  const [list, setList] = useState<ContributionDto[]>([])
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [reload, setReload] = useState(0)

  useEffect(() => {
    let stale = false
    mockApi.myRoles().then((r) => {
      if (stale) return
      setAllowed(r.includes('MODERATOR'))
      if (r.includes('MODERATOR')) mockApi.moderation()
        .then((l) => { if (!stale) setList(l) })
        .catch((e: ApiError) => { if (!stale) setError(e.message) })
    }).catch(() => { if (!stale) setAllowed(false) })
    return () => { stale = true }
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
        <ModerationCard
          key={c.id}
          contribution={c}
          onApprove={() => run(() => mockApi.approve(c.id))}
          onReject={(reason) => run(() => mockApi.reject(c.id, reason))}
        />
      ))}
    </div>
  )
}
