import { useEffect, useState } from 'react'
import { mockApi, type ApiError, type Page, type TermSummary } from '../mocks/api'
import { GlossaryList, LetterFilter } from '../components/glossary'
import { Alert, Loading, Pagination } from '../components/ui'

export default function GlossaryPage() {
  const [letter, setLetter] = useState('')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(0)
  const [data, setData] = useState<Page<TermSummary> | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let stale = false
    mockApi.listTerms(search, letter, page, 20)
      .then((d) => { if (!stale) setData(d) })
      .catch((e: ApiError) => { if (!stale) setError(e.message) })
    return () => { stale = true }
  }, [search, letter, page])

  return (
    <div className="stack">
      <div className="page-header">
        <h1>Glossaire</h1>
        <input type="search" placeholder="Filtrer…" value={search} onChange={(e) => { setSearch(e.target.value); setPage(0) }} aria-label="Filtrer le glossaire" />
      </div>
      <LetterFilter value={letter} onChange={(l) => { setLetter(l); setPage(0) }} />
      {error && <Alert variant="error">{error}</Alert>}
      {data ? <GlossaryList terms={data.content} /> : <Loading />}
      {data && <Pagination page={page} totalPages={data.totalPages} onPageChange={setPage} />}
    </div>
  )
}
