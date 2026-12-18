import { useId, type ComponentPropsWithoutRef } from 'react'
import styles from './CheckboxField.module.scss'

export interface CheckboxFieldProps extends Omit<ComponentPropsWithoutRef<'input'>, 'className' | 'style' | 'type'> {
  label: string
  hint?: string
}

export default function CheckboxField({ label, hint, id, ...props }: CheckboxFieldProps) {
  const generatedId = useId()
  const controlId = id ?? generatedId
  const hintId = `${controlId}-hint`
  return (
    <div className={styles.field}>
      <label htmlFor={controlId} className={styles.label}>
        <input id={controlId} type="checkbox" aria-describedby={hint ? hintId : undefined} {...props} />
        {label}
      </label>
      {hint && <span id={hintId} className={styles.hint}>{hint}</span>}
    </div>
  )
}
