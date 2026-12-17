import clsx from 'clsx'
import styles from './Button.module.scss'

export type ButtonVariant = 'default' | 'primary' | 'danger' | 'ghost'
export type ButtonSize = 'normal' | 'small'

export interface ButtonStyleProps {
  variant?: ButtonVariant
  size?: ButtonSize
}

export function buttonClassName({ variant = 'default', size = 'normal' }: ButtonStyleProps): string {
  return clsx(styles.button, variant !== 'default' && styles[variant], size === 'small' && styles.small)
}
