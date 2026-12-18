import { useState } from 'react'
import { useNavigate } from 'react-router'
import { SearchCombobox, SearchIntro } from '../components/search'
import { Button, Card, Page } from '../components/ui'
import { useSuggestions } from '../hooks/useSuggestions'

export default function SearchPage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const suggestions = useSuggestions(query)

  return (
    <Page narrow>
      <SearchIntro />
      <SearchCombobox value={query} onChange={setQuery} suggestions={suggestions} onSelect={(s) => navigate(`/terms/${s.id}`)} />
      {suggestions?.length === 0 && (
        <Card>
          <p>Aucun terme publié ne commence par « {query} ». La recherche a été signalée aux administrateurs.</p>
          <Button size="small" onClick={() => navigate(`/propose?term=${encodeURIComponent(query)}`)}>Proposer « {query} »</Button>
        </Card>
      )}
    </Page>
  )
}
