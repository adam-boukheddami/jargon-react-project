import clsx from 'clsx'
import type { ReactNode } from 'react'
import styles from './Alert.module.scss'

export type AlertVariant = 'error' | 'success' | 'info' | 'warning'

export interface AlertProps {
  variant: AlertVariant
  children: ReactNode
}

export default function Alert({ variant, children }: AlertProps) {
  const urgent = variant === 'error' || variant === 'warning'
  return (
    <div role={urgent ? 'alert' : 'status'} className={clsx(styles.alert, styles[variant])}>
      {children}
    </div>
  )
}
