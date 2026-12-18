import type { ReactNode } from 'react'
import styles from './PageHeader.module.scss'

export interface PageHeaderProps {
  title: string
  description?: string
  actions?: ReactNode
}

export default function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <div className={styles.header}>
      {description
        ? <div><h1>{title}</h1><p className={styles.description}>{description}</p></div>
        : <h1>{title}</h1>}
      {actions}
    </div>
  )
}
