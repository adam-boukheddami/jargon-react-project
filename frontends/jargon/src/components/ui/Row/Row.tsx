import clsx from 'clsx'
import type { ReactNode } from 'react'
import styles from './Row.module.scss'

export interface RowProps {
  justify?: 'start' | 'between'
  children: ReactNode
}

export default function Row({ justify = 'start', children }: RowProps) {
  return <div className={clsx(styles.row, justify === 'between' && styles.between)}>{children}</div>
}
