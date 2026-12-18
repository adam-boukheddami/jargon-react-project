import { useId, type ComponentPropsWithoutRef } from 'react'
import Field, { controlA11y } from './Field'

export interface SelectFieldProps extends Omit<ComponentPropsWithoutRef<'select'>, 'className' | 'style'> {
  label: string
  hint?: string
  error?: string
}

export default function SelectField({ label, hint, error, id, children, ...props }: SelectFieldProps) {
  const generatedId = useId()
  const controlId = id ?? generatedId
  return (
    <Field label={label} htmlFor={controlId} hint={hint} error={error}>
      <select id={controlId} {...controlA11y(controlId, hint, error)} {...props}>{children}</select>
    </Field>
  )
}
