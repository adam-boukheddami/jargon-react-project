import clsx from 'clsx'
import type { ReactNode } from 'react'
import styles from './Alert.module.scss'

export type AlertVariant = 'error' | 'success' | 'info' | 'warning'

export interface AlertProps {
  variant: AlertVariant
  action?: ReactNode
  children: ReactNode
}

export default function Alert({ variant, action, children }: AlertProps) {
  const urgent = variant === 'error' || variant === 'warning'
  return (
    <div role={urgent ? 'alert' : 'status'} className={clsx(styles.alert, styles[variant], action !== undefined && styles.withAction)}>
      {action === undefined ? children : <><span>{children}</span>{action}</>}
    </div>
  )
}
