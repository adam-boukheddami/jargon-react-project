import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { mockApi, type ApiError, type TermRequest, type TermSummary } from '../mocks/api'
import { TermForm } from '../components/term'
import { Page } from '../components/ui'

export default function ProposePage() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [all, setAll] = useState<TermSummary[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    mockApi.listTerms('', '', 0, 100).then((p) => setAll(p.content)).catch(() => setAll([]))
  }, [])

  async function propose(values: TermRequest) {
    setError(null)
    try {
      await mockApi.proposeTerm(values)
      navigate('/mine')
    } catch (e) {
      const err = e as ApiError
      setError(err.fields ? Object.values(err.fields).join(' · ') : err.message)
    }
  }

  return (
    <Page narrow>
      <TermForm initialTerm={params.get('term') ?? ''} relatedOptions={all} error={error} onSubmit={propose} />
    </Page>
  )
}
