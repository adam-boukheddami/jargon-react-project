import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { api, errorMessage, type ContributionDto } from '../api'
import { ContributionCard } from '../components/contribution'
import { Alert, Empty, Loading, Page } from '../components/ui'

export default function MinePage() {
  const [list, setList] = useState<ContributionDto[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    api.myContributions().then(setList).catch((e) => setError(errorMessage(e)))
  }, [])

  if (!list) return error ? <Alert variant="error">{error}</Alert> : <Loading />

  return (
    <Page narrow>
      <h1>Mes contributions</h1>
      {list.length === 0 && <Empty>Aucune contribution. <Link to="/propose">Proposer un terme</Link></Empty>}
      {list.map((c) => <ContributionCard key={c.id} contribution={c} />)}
    </Page>
  )
}
