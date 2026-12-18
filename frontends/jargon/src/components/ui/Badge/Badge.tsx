import clsx from 'clsx'
import type { ReactNode } from 'react'
import styles from './Badge.module.scss'

export type BadgeVariant = 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info'

export interface BadgeProps {
  variant?: BadgeVariant
  children: ReactNode
}

export default function Badge({ variant = 'neutral', children }: BadgeProps) {
  return <span className={clsx(styles.badge, variant !== 'neutral' && styles[variant])}>{children}</span>
}
