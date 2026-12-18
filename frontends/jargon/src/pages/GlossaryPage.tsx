import { useState } from 'react'
import { api } from '../api'
import { GlossaryList, LetterFilter } from '../components/glossary'
import { LoadError, Loading, Page, PageHeader, Pagination } from '../components/ui'
import { useResource } from '../hooks/useResource'

export default function GlossaryPage() {
  const [letter, setLetter] = useState('')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(0)
  const { data, error, reload } = useResource(() => api.listTerms(search, letter, page, 20), [search, letter, page])

  return (
    <Page>
      <PageHeader
        title="Glossaire"
        actions={<input type="search" placeholder="Filtrer…" value={search} onChange={(e) => { setSearch(e.target.value); setPage(0) }} aria-label="Filtrer le glossaire" />}
      />
      <LetterFilter value={letter} onChange={(l) => { setLetter(l); setPage(0) }} />
      {error && <LoadError message={error} onRetry={reload} />}
      {data ? <GlossaryList terms={data.content} /> : !error && <Loading />}
      {data && <Pagination page={page} totalPages={data.totalPages} onPageChange={setPage} />}
    </Page>
  )
}
