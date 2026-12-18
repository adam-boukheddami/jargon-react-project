import { api, type MissingDto } from '../api'
import { Empty, LinkButton, LoadError, Loading, Page, Table, Text, type TableColumn } from '../components/ui'
import { useResource } from '../hooks/useResource'

const columns: TableColumn<MissingDto>[] = [
  { header: 'Recherche', cell: (m) => <strong>{m.query}</strong> },
  { header: 'Nombre', cell: (m) => m.hits, numeric: true },
  { header: 'Dernière', cell: (m) => new Date(m.lastAt).toLocaleDateString('fr-FR') },
  { header: 'Action', hideHeader: true, cell: (m) => <LinkButton size="small" to={`/propose?term=${encodeURIComponent(m.query)}`}>Proposer</LinkButton> },
]

export default function MissingPage() {
  const { data: list, error, reload } = useResource(() => api.missingSearches(), [])

  if (!list) return error ? <LoadError message={error} onRetry={reload} /> : <Loading />

  return (
    <Page narrow>
      <h1>Recherches sans résultat</h1>
      <Text tone="muted">Comptage anonyme : les termes que les salariés cherchent et que le glossaire ne connaît pas.</Text>
      {list.length === 0 ? <Empty>Aucune.</Empty> : <Table columns={columns} rows={list} rowKey={(m) => m.query} />}
    </Page>
  )
}
