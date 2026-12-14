import { type KeyboardEvent } from 'react'
import { type Suggestion } from '../mocks/api'

export default function SearchCombobox({listId, open, items, query, active, announce, optionId, onKeyDown, setQuery, setOpen, setActive, go}
: {listId: string, open: boolean, items: Suggestion[], query: string, active: number, announce: string,
    optionId: (i: number) => string
    onKeyDown: (e: KeyboardEvent<HTMLInputElement>) => void, 
    setQuery: (value: React.SetStateAction<string>) => void,
    setOpen: (value: React.SetStateAction<boolean>) => void,
    setActive: (value: React.SetStateAction<number>) => void,
    go: (s: Suggestion) => void | Promise<void>
}) {
    return (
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
    )
}