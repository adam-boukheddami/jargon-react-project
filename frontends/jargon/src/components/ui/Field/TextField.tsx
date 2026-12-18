import { useId, type ComponentPropsWithoutRef } from 'react'
import Field, { controlA11y } from './Field'

export interface TextFieldProps extends Omit<ComponentPropsWithoutRef<'input'>, 'className' | 'style'> {
  label: string
  hint?: string
  error?: string
}

export default function TextField({ label, hint, error, id, ...props }: TextFieldProps) {
  const generatedId = useId()
  const controlId = id ?? generatedId
  return (
    <Field label={label} htmlFor={controlId} hint={hint} error={error}>
      <input id={controlId} {...controlA11y(controlId, hint, error)} {...props} />
    </Field>
  )
}
