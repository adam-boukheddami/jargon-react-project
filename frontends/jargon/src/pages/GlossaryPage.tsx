import { useEffect, useState } from 'react'
import { mockApi, type ApiError, type Page as PageResult, type TermSummary } from '../mocks/api'
import { GlossaryList, LetterFilter } from '../components/glossary'
import { Alert, Loading, Page, PageHeader, Pagination } from '../components/ui'

export default function GlossaryPage() {
  const [letter, setLetter] = useState('')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(0)
  const [data, setData] = useState<PageResult<TermSummary> | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let stale = false
    mockApi.listTerms(search, letter, page, 20)
      .then((d) => { if (!stale) setData(d) })
      .catch((e: ApiError) => { if (!stale) setError(e.message) })
    return () => { stale = true }
  }, [search, letter, page])

  return (
    <Page>
      <PageHeader
        title="Glossaire"
        actions={<input type="search" placeholder="Filtrer…" value={search} onChange={(e) => { setSearch(e.target.value); setPage(0) }} aria-label="Filtrer le glossaire" />}
      />
      <LetterFilter value={letter} onChange={(l) => { setLetter(l); setPage(0) }} />
      {error && <Alert variant="error">{error}</Alert>}
      {data ? <GlossaryList terms={data.content} /> : <Loading />}
      {data && <Pagination page={page} totalPages={data.totalPages} onPageChange={setPage} />}
    </Page>
  )
}
