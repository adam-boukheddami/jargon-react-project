import type { ReactNode } from 'react'
import styles from './Empty.module.scss'

export interface EmptyProps {
  children: ReactNode
}

export default function Empty({ children }: EmptyProps) {
  return <div className={styles.empty}>{children}</div>
}
