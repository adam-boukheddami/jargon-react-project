import { useEffect, useState } from 'react'
import { mockApi, type ApiError, type MissingDto } from '../mocks/api'
import { LinkButton } from '../components/ui'

export default function MissingPage() {
  const [list, setList] = useState<MissingDto[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    mockApi.missingSearches().then(setList).catch((e: ApiError) => setError(e.message))
  }, [])

  if (!list) return error ? <div className="alert alert--error">{error}</div> : <div className="loading">Chargement…</div>

  return (
    <div className="narrow-page stack">
      <h1>Recherches sans résultat</h1>
      <p className="muted">Comptage anonyme : les termes que les salariés cherchent et que le glossaire ne connaît pas.</p>
      {list.length === 0 ? <div className="empty">Aucune.</div> : (
        <table className="table">
          <thead><tr><th>Recherche</th><th className="num">Nombre</th><th>Dernière</th><th /></tr></thead>
          <tbody>
            {list.map((m) => (
              <tr key={m.query}>
                <td><strong>{m.query}</strong></td>
                <td className="num">{m.hits}</td>
                <td>{new Date(m.lastAt).toLocaleDateString('fr-FR')}</td>
                <td><LinkButton size="small" to={`/propose?term=${encodeURIComponent(m.query)}`}>Proposer</LinkButton></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
