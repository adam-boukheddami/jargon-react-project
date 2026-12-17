import type { ComponentPropsWithoutRef } from 'react'
import { buttonClassName, type ButtonStyleProps } from './buttonClassName'

export interface ButtonProps extends Omit<ComponentPropsWithoutRef<'button'>, 'className' | 'style'>, ButtonStyleProps {}

export default function Button({ variant, size, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={buttonClassName({ variant, size })} {...props} />
}
