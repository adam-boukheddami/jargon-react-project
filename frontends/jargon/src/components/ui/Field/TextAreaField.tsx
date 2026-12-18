import { useId, type ComponentPropsWithoutRef } from 'react'
import Field, { controlA11y } from './Field'

export interface TextAreaFieldProps extends Omit<ComponentPropsWithoutRef<'textarea'>, 'className' | 'style'> {
  label: string
  hint?: string
  error?: string
}

export default function TextAreaField({ label, hint, error, id, ...props }: TextAreaFieldProps) {
  const generatedId = useId()
  const controlId = id ?? generatedId
  return (
    <Field label={label} htmlFor={controlId} hint={hint} error={error}>
      <textarea id={controlId} {...controlA11y(controlId, hint, error)} {...props} />
    </Field>
  )
}
