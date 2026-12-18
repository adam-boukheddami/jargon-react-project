import { useEffect, useState } from 'react'
import { mockApi, type Suggestion } from '../mocks/api'

const DEBOUNCE_MS = 250

// Requêtes « debouncées » ; une réponse arrivée après une saisie plus récente est ignorée.
export function useSuggestions(query: string): Suggestion[] | null {
  const [items, setItems] = useState<Suggestion[] | null>(null)

  useEffect(() => {
    if (!query.trim()) {
      setItems(null)
      return
    }
    let stale = false
    const timer = setTimeout(() => {
      mockApi.suggest(query).then((list) => { if (!stale) setItems(list) }).catch(() => undefined)
    }, DEBOUNCE_MS)
    return () => {
      stale = true
      clearTimeout(timer)
    }
  }, [query])

  return items
}
