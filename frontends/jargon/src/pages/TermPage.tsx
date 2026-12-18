import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { mockApi, type ApiError, type TermDto } from '../mocks/api'
import { DefinitionForm, DefinitionList, RelatedTerms, TermHeader, type DefinitionFormValues } from '../components/term'
import { Alert, Loading } from '../components/ui'

export default function TermPage() {
  const { id = '' } = useParams()
  const [term, setTerm] = useState<TermDto | null>(null)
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

  async function propose({ text, example }: DefinitionFormValues) {
    setError(null)
    try {
      await mockApi.proposeDefinition(id, text, example)
      setMessage('Définition envoyée en modération.')
      return true
    } catch (e) {
      const err = e as ApiError
      setError(err.fields ? Object.values(err.fields).join(' · ') : err.message)
      return false
    }
  }

  if (!term) return error ? <Alert variant="error">{error}</Alert> : <Loading />

  return (
    <div className="narrow-page stack">
      <TermHeader term={term.term} expansion={term.expansion} teamOfOrigin={term.teamOfOrigin} />
      {message && <Alert variant="success">{message}</Alert>}
      {error && <Alert variant="error">{error}</Alert>}
      <DefinitionList definitions={term.definitions} onToggleVote={(d) => toggle(d.id, d.votedByMe)} />
      <RelatedTerms related={term.related} />
      <DefinitionForm onSubmit={propose} />
    </div>
  )
}
