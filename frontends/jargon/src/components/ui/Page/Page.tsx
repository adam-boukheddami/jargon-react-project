import clsx from 'clsx'
import type { ReactNode } from 'react'
import styles from './Page.module.scss'

export interface PageProps {
  narrow?: boolean
  children: ReactNode
}

export default function Page({ narrow = false, children }: PageProps) {
  return <div className={clsx(styles.page, narrow && styles.narrow)}>{children}</div>
}
