import type { ReactNode } from 'react'
import styles from './Field.module.scss'

export interface FieldProps {
  label: string
  htmlFor: string
  hint?: string
  error?: string
  children: ReactNode
}

export function messageId(controlId: string): string {
  return `${controlId}-message`
}

export function controlA11y(controlId: string, hint?: string, error?: string) {
  return {
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error || hint ? messageId(controlId) : undefined,
  }
}

export default function Field({ label, htmlFor, hint, error, children }: FieldProps) {
  return (
    <div className={styles.field}>
      <label htmlFor={htmlFor} className={styles.label}>{label}</label>
      {children}
      {error
        ? <span id={messageId(htmlFor)} className={styles.error}>{error}</span>
        : hint && <span id={messageId(htmlFor)} className={styles.hint}>{hint}</span>}
    </div>
  )
}
