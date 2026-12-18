import clsx from 'clsx'
import { NavLink } from 'react-router'
import type { UserDto } from '../../../api/types'
import { Badge, Button } from '../../ui'
import styles from './AppHeader.module.scss'

const LINKS = [
  { to: '/', label: 'Recherche', adminOnly: false },
  { to: '/glossary', label: 'Glossaire A–Z', adminOnly: false },
  { to: '/propose', label: 'Proposer un terme', adminOnly: false },
  { to: '/mine', label: 'Mes contributions', adminOnly: false },
  { to: '/moderation', label: 'Modération', adminOnly: false },
  { to: '/missing', label: 'Manques', adminOnly: true },
]

export interface AppHeaderProps {
  user: UserDto
  onLogout: () => void
}

export default function AppHeader({ user, onLogout }: AppHeaderProps) {
  const isAdmin = user.role === 'ADMIN'
  return (
    <header className={styles.header}>
      <div className={styles.brand}>Jargon</div>
      <nav className={styles.nav} aria-label="Navigation principale">
        {LINKS.filter((l) => isAdmin || !l.adminOnly).map((l) => (
          <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => clsx(styles.link, isActive && styles.active)}>{l.label}</NavLink>
        ))}
      </nav>
      <div className={styles.user}>
        <span>{user.displayName}</span>
        {isAdmin && (
          <NavLink to="/users" className={({ isActive }) => clsx(styles.adminLink, isActive && styles.adminActive)} aria-label="admin : gérer les utilisateurs" title="Gérer les utilisateurs">
            <Badge variant="accent">admin</Badge>
          </NavLink>
        )}
        <Button variant="ghost" size="small" onClick={onLogout}>Déconnexion</Button>
      </div>
    </header>
  )
}
