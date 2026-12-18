import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { mockApi, type ApiError, type ContributionDto } from '../mocks/api'
import { ContributionCard } from '../components/contribution'
import { Alert, Empty, Loading } from '../components/ui'

export default function MinePage() {
  const [list, setList] = useState<ContributionDto[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    mockApi.myContributions().then(setList).catch((e: ApiError) => setError(e.message))
  }, [])

  if (!list) return error ? <Alert variant="error">{error}</Alert> : <Loading />

  return (
    <div className="narrow-page stack">
      <h1>Mes contributions</h1>
      {list.length === 0 && <Empty>Aucune contribution. <Link to="/propose">Proposer un terme</Link></Empty>}
      {list.map((c) => <ContributionCard key={c.id} contribution={c} />)}
    </div>
  )
}
