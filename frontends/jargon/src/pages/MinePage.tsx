import { Link } from 'react-router'
import { api } from '../api'
import { ContributionCard } from '../components/contribution'
import { Empty, LoadError, Loading, Page } from '../components/ui'
import { useResource } from '../hooks/useResource'

export default function MinePage() {
  const { data: list, error, reload } = useResource(() => api.myContributions(), [])

  if (!list) return error ? <LoadError message={error} onRetry={reload} /> : <Loading />

  return (
    <Page narrow>
      <h1>Mes contributions</h1>
      {list.length === 0 && <Empty>Aucune contribution. <Link to="/propose">Proposer un terme</Link></Empty>}
      {list.map((c) => <ContributionCard key={c.id} contribution={c} />)}
    </Page>
  )
}
