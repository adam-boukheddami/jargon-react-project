import clsx from 'clsx'
import styles from './LetterFilter.module.scss'

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

export interface LetterFilterProps {
  value: string
  onChange: (letter: string) => void
}

export default function LetterFilter({ value, onChange }: LetterFilterProps) {
  const choices = [{ letter: '', label: 'Tous' }, ...LETTERS.map((l) => ({ letter: l, label: l }))]
  return (
    <nav className={styles.letters} aria-label="Première lettre">
      {choices.map(({ letter, label }) => (
        <button key={label} type="button" className={clsx(styles.letter, value === letter && styles.active)} aria-pressed={value === letter} onClick={() => onChange(letter)}>
          {label}
        </button>
      ))}
    </nav>
  )
}
