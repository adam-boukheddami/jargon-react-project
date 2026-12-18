import clsx from 'clsx'
import { useId, useState, type KeyboardEvent } from 'react'
import type { Suggestion } from '../../../api/types'
import styles from './SearchCombobox.module.scss'

export interface SearchComboboxProps {
  value: string
  onChange: (value: string) => void
  suggestions: Suggestion[] | null
  onSelect: (suggestion: Suggestion) => void
}

function announcement(suggestions: Suggestion[] | null): string {
  if (suggestions === null) return ''
  if (suggestions.length === 0) return 'Aucun terme trouvé'
  const plural = suggestions.length > 1 ? 's' : ''
  return `${suggestions.length} suggestion${plural} disponible${plural}`
}

/**
 * Autocomplétion conforme au motif ARIA « combobox » (liste) :
 * ↑ ↓ pour parcourir, Entrée pour ouvrir la fiche, Échap pour fermer, Tab pour quitter.
 */
export default function SearchCombobox({ value, onChange, suggestions, onSelect }: SearchComboboxProps) {
  const listId = useId()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const [shown, setShown] = useState(suggestions)
  const items = suggestions ?? []

  if (shown !== suggestions) {
    setShown(suggestions)
    setActive(-1)
    setOpen(true)
  }

  const optionId = (i: number) => `${listId}-option-${i}`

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
        onSelect(items[active])
      }
    } else if (e.key === 'Escape') {
      if (open) {
        e.preventDefault()
        setOpen(false)
        setActive(-1)
      } else onChange('')
    } else if (e.key === 'Tab') {
      setOpen(false)
    }
  }

  return (
    <div className={styles.combobox}>
      <label htmlFor={`${listId}-input`} className={styles['visually-hidden']}>Rechercher un terme</label>
      <input
        id={`${listId}-input`}
        className={styles.input}
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={open && items.length > 0}
        aria-controls={`${listId}-list`}
        aria-activedescendant={open && active >= 0 ? optionId(active) : undefined}
        autoComplete="off"
        placeholder="ex. MEP, POC, RACI…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onFocus={() => items.length && setOpen(true)}
      />
      <ul id={`${listId}-list`} role="listbox" aria-label="Suggestions" className={styles.list} hidden={!open || items.length === 0}>
        {items.map((s, i) => (
          <li key={s.id} id={optionId(i)} role="option" aria-selected={i === active} className={clsx(styles.option, i === active && styles.active)}
            onMouseDown={(e) => e.preventDefault()} onClick={() => onSelect(s)} onMouseEnter={() => setActive(i)}>
            <strong>{s.term}</strong>{s.expansion && <span className={styles.expansion}> — {s.expansion}</span>}
          </li>
        ))}
      </ul>
      <div className={styles['visually-hidden']} aria-live="polite" role="status">{announcement(suggestions)}</div>
    </div>
  )
}
