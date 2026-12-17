import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { useNavigate } from 'react-router'
import { mockApi, type Suggestion } from '../mocks/api'
import SearchCombobox from '../components/SearchCombobox'
import { Button } from '../components/ui'

const DEBOUNCE_MS = 250

/**
 * Autocomplétion conforme au motif ARIA « combobox » (liste) :
 * ↑ ↓ pour parcourir, Entrée pour ouvrir la fiche, Échap pour fermer, Tab pour quitter.
 * Requêtes « debouncées » ; une réponse arrivée après une saisie plus récente est ignorée.
 */
export default function SearchPage() {
  const navigate = useNavigate()
  const listId = useId()
  const [query, setQuery] = useState('')
  const [items, setItems] = useState<Suggestion[]>([])
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const [searched, setSearched] = useState(false)
  const lastRequest = useRef(0)

  useEffect(() => {
    if (!query.trim()) {
      setItems([])
      setOpen(false)
      setSearched(false)
      return
    }
    const ticket = ++lastRequest.current
    const timer = setTimeout(() => {
      mockApi.suggest(query).then((list) => {
        if (ticket !== lastRequest.current) return
        setItems(list)
        setActive(-1)
        setOpen(true)
        setSearched(true)
      }).catch(() => undefined)
    }, DEBOUNCE_MS)
    return () => clearTimeout(timer)
  }, [query])

  const optionId = (i: number) => `${listId}-option-${i}`
  const go = (s: Suggestion) => navigate(`/terms/${s.id}`)

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (!open && items.length) setOpen(true)
      setActive((i) => (items.length ? (i + 1) % items.length : -1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => (items.length ? (i <= 0 ? items.length - 1 : i - 1) : -1))
    } else if (e.key === 'Enter') {
      if (open && active >= 0 && items[active]) {
        e.preventDefault()
        go(items[active])
      }
    } else if (e.key === 'Escape') {
      if (open) {
        e.preventDefault()
        setOpen(false)
        setActive(-1)
      } else setQuery('')
    } else if (e.key === 'Tab') {
      setOpen(false)
    }
  }

  const announce = !searched ? '' : items.length === 0 ? 'Aucun terme trouvé' : `${items.length} suggestion${items.length > 1 ? 's' : ''} disponible${items.length > 1 ? 's' : ''}`

  return (
    <div className="narrow-page stack search-page">
      <h1>Que veut dire… ?</h1>
      <p className="muted">Tapez un acronyme ou un mot du jargon interne.</p>
      <SearchCombobox
        listId={listId} 
        open={open} 
        items={items} 
        query={query} 
        active={active} 
        announce={announce} 
        optionId={optionId}
        onKeyDown={onKeyDown}
        setQuery={setQuery}
        setActive={setActive}
        setOpen={setOpen}
        go={go}
      ></SearchCombobox>
      {searched && items.length === 0 && (
        <div className="card">
          <p>Aucun terme publié ne commence par « {query} ». La recherche a été signalée aux administrateurs.</p>
          <Button size="small" onClick={() => navigate(`/propose?term=${encodeURIComponent(query)}`)}>Proposer « {query} »</Button>
        </div>
      )}
    </div>
  )
}
