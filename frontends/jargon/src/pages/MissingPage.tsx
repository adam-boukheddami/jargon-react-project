import { useEffect, useState } from 'react'
import { mockApi, type ApiError, type MissingDto } from '../mocks/api'
import { Alert, Empty, LinkButton, Loading, Table, type TableColumn } from '../components/ui'

const columns: TableColumn<MissingDto>[] = [
  { header: 'Recherche', cell: (m) => <strong>{m.query}</strong> },
  { header: 'Nombre', cell: (m) => m.hits, numeric: true },
  { header: 'Dernière', cell: (m) => new Date(m.lastAt).toLocaleDateString('fr-FR') },
  { header: '', cell: (m) => <LinkButton size="small" to={`/propose?term=${encodeURIComponent(m.query)}`}>Proposer</LinkButton> },
]

export default function MissingPage() {
  const [list, setList] = useState<MissingDto[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    mockApi.missingSearches().then(setList).catch((e: ApiError) => setError(e.message))
  }, [])

  if (!list) return error ? <Alert variant="error">{error}</Alert> : <Loading />

  return (
    <div className="narrow-page stack">
      <h1>Recherches sans résultat</h1>
      <p className="muted">Comptage anonyme : les termes que les salariés cherchent et que le glossaire ne connaît pas.</p>
      {list.length === 0 ? <Empty>Aucune.</Empty> : <Table columns={columns} rows={list} rowKey={(m) => m.query} />}
    </div>
  )
}
