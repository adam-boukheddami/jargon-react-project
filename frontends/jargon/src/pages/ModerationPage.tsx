import { useState } from 'react'
import { api, errorMessage, type ContributionDto } from '../api'
import { ModerationCard } from '../components/moderation'
import { Alert, Empty, LoadError, Loading, Page } from '../components/ui'
import { useResource } from '../hooks/useResource'

type Queue = { allowed: false } | { allowed: true; list: ContributionDto[] }

async function loadQueue(): Promise<Queue> {
  const roles = await api.myRoles()
  if (!roles.includes('MODERATOR')) return { allowed: false }
  return { allowed: true, list: await api.moderation() }
}

export default function ModerationPage() {
  const { data: queue, error: loadError, reload, setData } = useResource(loadQueue, [])
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function run(list: ContributionDto[], action: () => Promise<ContributionDto>) {
    setError(null)
    setMessage(null)
    try {
      const c = await action()
      setMessage(`« ${c.term} » : ${c.status === 'PUBLISHED' ? 'publié' : 'refusé'}.`)
      setData({ allowed: true, list: list.filter((item) => item.id !== c.id) })
      reload()
    } catch (e) {
      setError(errorMessage(e))
    }
  }

  if (!queue) return loadError ? <LoadError message={loadError} onRetry={reload} /> : <Loading />
  if (!queue.allowed) return <Alert variant="error">Réservé aux modérateurs.</Alert>

  return (
    <Page narrow>
      <h1>Modération</h1>
      {message && <Alert variant="success">{message}</Alert>}
      {error && <Alert variant="error">{error}</Alert>}
      {loadError && <LoadError message={loadError} onRetry={reload} />}
      {queue.list.length === 0 && <Empty>Rien à modérer.</Empty>}
      {queue.list.map((c) => (
        <ModerationCard
          key={c.id}
          contribution={c}
          onApprove={() => run(queue.list, () => api.approve(c.id))}
          onReject={(reason) => run(queue.list, () => api.reject(c.id, reason))}
        />
      ))}
    </Page>
  )
}
