import { useEffect, useState } from 'react'
import { api, errorMessage, type ContributionDto } from '../api'
import { ModerationCard } from '../components/moderation'
import { Alert, Empty, Loading, Page } from '../components/ui'

export default function ModerationPage() {
  const [allowed, setAllowed] = useState<boolean | null>(null)
  const [list, setList] = useState<ContributionDto[]>([])
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [reload, setReload] = useState(0)

  useEffect(() => {
    let stale = false
    api.myRoles().then((r) => {
      if (stale) return
      setAllowed(r.includes('MODERATOR'))
      if (r.includes('MODERATOR')) api.moderation()
        .then((l) => { if (!stale) setList(l) })
        .catch((e) => { if (!stale) setError(errorMessage(e)) })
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
      setError(errorMessage(e))
    }
  }

  if (allowed === null) return <Loading />
  if (!allowed) return <Alert variant="error">Réservé aux modérateurs.</Alert>

  return (
    <Page narrow>
      <h1>Modération</h1>
      {message && <Alert variant="success">{message}</Alert>}
      {error && <Alert variant="error">{error}</Alert>}
      {list.length === 0 && <Empty>Rien à modérer.</Empty>}
      {list.map((c) => (
        <ModerationCard
          key={c.id}
          contribution={c}
          onApprove={() => run(() => api.approve(c.id))}
          onReject={(reason) => run(() => api.reject(c.id, reason))}
        />
      ))}
    </Page>
  )
}
