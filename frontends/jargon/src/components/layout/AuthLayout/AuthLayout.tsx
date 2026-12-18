import type { ReactNode } from 'react'
import { Card, Text } from '../../ui'
import styles from './AuthLayout.module.scss'

export interface AuthLayoutProps {
  title: string
  subtitle?: string
  children: ReactNode
}

export default function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <div className={styles.screen}>
      <div className={styles.container}>
        <Card gap="normal">
          <h1 className={styles.title}>{title}</h1>
          {subtitle && <Text tone="muted">{subtitle}</Text>}

          {children}
        </Card>
      </div>
    </div>
  )
}
