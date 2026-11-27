import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { useNavigate } from 'react-router'
import { mockApi, type Suggestion } from '../mocks/api'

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
      <div className="combobox">
        <label htmlFor={`${listId}-input`} className="sr-only">Rechercher un terme</label>
        <input
          id={`${listId}-input`}
          className="combobox__input"
          type="text"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open && items.length > 0}
          aria-controls={`${listId}-list`}
          aria-activedescendant={open && active >= 0 ? optionId(active) : undefined}
          autoComplete="off"
          placeholder="ex. MEP, POC, RACI…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onKeyDown}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          onFocus={() => items.length && setOpen(true)}
        />
        <ul id={`${listId}-list`} role="listbox" aria-label="Suggestions" className="combobox__list" hidden={!open || items.length === 0}>
          {items.map((s, i) => (
            <li key={s.id} id={optionId(i)} role="option" aria-selected={i === active} className={`combobox__option${i === active ? ' combobox__option--active' : ''}`}
              onMouseDown={(e) => e.preventDefault()} onClick={() => go(s)} onMouseEnter={() => setActive(i)}>
              <strong>{s.term}</strong>{s.expansion && <span className="muted"> — {s.expansion}</span>}
            </li>
          ))}
        </ul>
        <div className="sr-only" aria-live="polite" role="status">{announce}</div>
      </div>
      {searched && items.length === 0 && (
        <div className="card">
          <p>Aucun terme publié ne commence par « {query} ». La recherche a été signalée aux administrateurs.</p>
          <button className="btn btn--small" onClick={() => navigate(`/propose?term=${encodeURIComponent(query)}`)}>Proposer « {query} »</button>
        </div>
      )}
    </div>
  )
}
