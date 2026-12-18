import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { api, errorMessage, type TermDto } from '../api'
import { DefinitionForm, DefinitionList, RelatedTerms, TermHeader, type DefinitionFormValues } from '../components/term'
import { Alert, Loading, Page } from '../components/ui'

export default function TermPage() {
  const { id = '' } = useParams()
  const [term, setTerm] = useState<TermDto | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [reload, setReload] = useState(0)

  useEffect(() => {
    let stale = false
    api.getTerm(id)
      .then((t) => { if (!stale) setTerm(t) })
      .catch((e) => { if (!stale) setError(errorMessage(e)) })
    return () => { stale = true }
  }, [id, reload])

  async function toggle(defId: string, voted: boolean) {
    setError(null)
    try {
      await (voted ? api.unvote(defId) : api.vote(defId))
      setReload((n) => n + 1)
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

  if (!term) return error ? <Alert variant="error">{error}</Alert> : <Loading />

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
