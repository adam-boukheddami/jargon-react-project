import type { ReactNode } from 'react'
import type { UserDto } from '../../../api/types'
import AppHeader from '../AppHeader/AppHeader'
import styles from './AppLayout.module.scss'

export interface AppLayoutProps {
  user: UserDto
  onLogout: () => void
  children: ReactNode
}

export default function AppLayout({ user, onLogout, children }: AppLayoutProps) {
  return (
    <div>
      <AppHeader user={user} onLogout={onLogout} />
      <main className={styles.main}>{children}</main>
    </div>
  )
}
