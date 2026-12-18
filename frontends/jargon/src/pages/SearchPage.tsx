import { useState } from 'react'
import { useNavigate } from 'react-router'
import { SearchCombobox } from '../components/search'
import { Button, Card } from '../components/ui'
import { useSuggestions } from '../hooks/useSuggestions'

export default function SearchPage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const suggestions = useSuggestions(query)

  return (
    <div className="narrow-page stack search-page">
      <h1>Que veut dire… ?</h1>
      <p className="muted">Tapez un acronyme ou un mot du jargon interne.</p>
      <SearchCombobox value={query} onChange={setQuery} suggestions={suggestions} onSelect={(s) => navigate(`/terms/${s.id}`)} />
      {suggestions?.length === 0 && (
        <Card>
          <p>Aucun terme publié ne commence par « {query} ». La recherche a été signalée aux administrateurs.</p>
          <Button size="small" onClick={() => navigate(`/propose?term=${encodeURIComponent(query)}`)}>Proposer « {query} »</Button>
        </Card>
      )}
    </div>
  )
}
