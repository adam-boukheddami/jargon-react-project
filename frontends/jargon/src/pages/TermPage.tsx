import { useState } from 'react'
import { useParams } from 'react-router'
import { api, errorMessage } from '../api'
import { DefinitionForm, DefinitionList, RelatedTerms, TermHeader, type DefinitionFormValues } from '../components/term'
import { Alert, LoadError, Loading, Page } from '../components/ui'
import { useResource } from '../hooks/useResource'

export default function TermPage() {
  const { id = '' } = useParams()
  const { data: term, error: loadError, reload, setData } = useResource(() => api.getTerm(id), [id])
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function toggle(defId: string, voted: boolean) {
    setError(null)
    try {
      await (voted ? api.unvote(defId) : api.vote(defId))
      setData(await api.getTerm(id))
    } catch (e) {
      setError(errorMessage(e))
    }
  }

  async function propose({ text, example }: DefinitionFormValues) {
    setError(null)
    try {
      await api.proposeDefinition(id, text, example)
      setMessage('Définition envoyée en modération.')
      return true
    } catch (e) {
      setError(errorMessage(e))
      return false
    }
  }

  if (!term) return loadError ? <LoadError message={loadError} onRetry={reload} /> : <Loading />

  return (
    <Page narrow>
      <TermHeader term={term.term} expansion={term.expansion} teamOfOrigin={term.teamOfOrigin} />
      {message && <Alert variant="success">{message}</Alert>}
      {error && <Alert variant="error">{error}</Alert>}
      <DefinitionList definitions={term.definitions} onToggleVote={(d) => toggle(d.id, d.votedByMe)} />
      <RelatedTerms related={term.related} />
      <DefinitionForm onSubmit={propose} />
    </Page>
  )
}
