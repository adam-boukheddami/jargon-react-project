import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { api, splitErrors, type TermRequest, type TermSummary } from '../api'
import { TermForm, type TermFormErrors } from '../components/term'
import { Page } from '../components/ui'

const FIELDS = ['term', 'expansion', 'teamOfOrigin', 'definition', 'example', 'relatedTermIds'] as const

export default function ProposePage() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [all, setAll] = useState<TermSummary[]>([])
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<TermFormErrors>({})

  useEffect(() => {
    api.listTerms('', '', 0, 100).then((p) => setAll(p.content)).catch(() => setAll([]))
  }, [])

  async function propose(values: TermRequest) {
    setError(null)
    setFieldErrors({})
    try {
      await api.proposeTerm(values)
      navigate('/mine')
    } catch (e) {
      const { message, fields } = splitErrors(e, FIELDS)
      setError(message)
      setFieldErrors(fields)
    }
  }

  return (
    <Page narrow>
      <TermForm initialTerm={params.get('term') ?? ''} relatedOptions={all} error={error} fieldErrors={fieldErrors} onSubmit={propose} />
    </Page>
  )
}
