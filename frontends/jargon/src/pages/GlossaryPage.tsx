import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { mockApi, type ApiError, type Page, type TermSummary } from '../mocks/api'
import { Button } from '../components/ui'

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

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
      <nav className="letters" aria-label="Première lettre">
        <button className={`letter${letter === '' ? ' letter--active' : ''}`} aria-pressed={letter === ''} onClick={() => { setLetter(''); setPage(0) }}>Tous</button>
        {LETTERS.map((l) => <button key={l} className={`letter${letter === l ? ' letter--active' : ''}`} aria-pressed={letter === l} onClick={() => { setLetter(l); setPage(0) }}>{l}</button>)}
      </nav>
      {error && <div className="alert alert--error">{error}</div>}
      {!data ? <div className="loading">Chargement…</div> : data.content.length === 0 ? <div className="empty">Aucun terme.</div> : (
        <dl className="glossary">
          {data.content.map((t) => (
            <div key={t.id} className="glossary__item">
              <dt><Link to={`/terms/${t.id}`}>{t.term}</Link>{t.teamOfOrigin && <span className="badge">{t.teamOfOrigin}</span>}</dt>
              <dd>{t.expansion ?? <span className="muted">—</span>} <span className="small muted">· {t.definitions} définition{t.definitions > 1 ? 's' : ''}</span></dd>
            </div>
          ))}
        </dl>
      )}
      {data && data.totalPages > 1 && (
        <div className="pagination">
          <Button size="small" disabled={page === 0} onClick={() => setPage(page - 1)}>Précédent</Button>
          <span>Page {page + 1} / {data.totalPages}</span>
          <Button size="small" disabled={page + 1 >= data.totalPages} onClick={() => setPage(page + 1)}>Suivant</Button>
        </div>
      )}
    </div>
  )
}
