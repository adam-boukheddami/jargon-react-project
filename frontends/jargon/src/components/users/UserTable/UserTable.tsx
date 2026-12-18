import type { UserDto } from '../../../api/types'
import { Badge, Button, Row, Table, Text, type TableColumn } from '../../ui'
import styles from './UserTable.module.scss'

export interface UserTableProps {
  users: UserDto[]
  currentUserId: string
  onEdit: (user: UserDto) => void
  onDelete: (user: UserDto) => void
}

export default function UserTable({ users, currentUserId, onEdit, onDelete }: UserTableProps) {
  const columns: TableColumn<UserDto>[] = [
    {
      header: 'Nom',
      cell: (u) => (
        <>
          <strong>{u.displayName}</strong>
          {u.id === currentUserId && <Text as="span" tone="muted" size="small"> (vous)</Text>}
        </>
      ),
    },
    { header: 'Email', cell: (u) => u.email },
    { header: 'Rôle', cell: (u) => <Badge variant={u.role === 'ADMIN' ? 'accent' : 'neutral'}>{u.role === 'ADMIN' ? 'admin' : 'utilisateur'}</Badge> },
    { header: 'Statut', cell: (u) => <Badge variant={u.enabled ? 'success' : 'warning'}>{u.enabled ? 'actif' : 'désactivé'}</Badge> },
    {
      header: <span className={styles.visuallyHidden}>Actions</span>,
      cell: (u) => (
        <Row>
          <Button size="small" onClick={() => onEdit(u)} aria-label={`Modifier ${u.displayName}`}>Modifier</Button>
          <Button size="small" variant="danger" onClick={() => onDelete(u)} disabled={u.id === currentUserId} aria-label={`Supprimer ${u.displayName}`}>Supprimer</Button>
        </Row>
      ),
    },
  ]
  return <Table columns={columns} rows={users} rowKey={(u) => u.id} />
}
