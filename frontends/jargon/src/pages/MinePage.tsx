import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { mockApi, type ApiError, type ContributionDto, type ContributionStatus } from '../mocks/api'
import { Badge, type BadgeVariant } from '../components/ui'

export const STATUS: Record<ContributionStatus, [string, BadgeVariant]> = { PENDING: ['En modération', 'warning'], PUBLISHED: ['Publiée', 'success'], REJECTED: ['Refusée', 'danger'] }

export default function MinePage() {
  const [list, setList] = useState<ContributionDto[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    mockApi.myContributions().then(setList).catch((e: ApiError) => setError(e.message))
  }, [])

  if (!list) return error ? <div className="alert alert--error">{error}</div> : <div className="loading">Chargement…</div>

  return (
    <div className="narrow-page stack">
      <h1>Mes contributions</h1>
      {list.length === 0 && <div className="empty">Aucune contribution. <Link to="/propose">Proposer un terme</Link></div>}
      {list.map((c) => (
        <div key={c.id} className="card stack stack--small">
          <div className="row row--between">
            <span><strong>{c.status === 'PUBLISHED' ? <Link to={`/terms/${c.termId}`}>{c.term}</Link> : c.term}</strong> <span className="small muted">{c.kind === 'TERM' ? 'nouveau terme' : 'définition'}</span></span>
            <Badge variant={STATUS[c.status][1]}>{STATUS[c.status][0]}</Badge>
          </div>
          <span className="small">{c.text}</span>
          {c.reason && <span className="small text-danger">Motif : {c.reason}</span>}
        </div>
      ))}
    </div>
  )
}
