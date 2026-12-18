import type { DemoAccount } from '../../../mocks/api'
import { Badge, Button, Table, Text, type TableColumn } from '../../ui'
import styles from './DemoAccounts.module.scss'

export interface DemoAccountsProps {
  accounts: DemoAccount[]
  onUse: (account: DemoAccount) => void
}

export default function DemoAccounts({ accounts, onUse }: DemoAccountsProps) {
  const columns: TableColumn<DemoAccount>[] = [
    {
      header: 'Nom',
      cell: (a) => (
        <>
          {a.displayName}
          {a.role === 'ADMIN' && <Badge variant="accent">admin</Badge>}
          {a.note && <Text as="div" tone="muted" size="small">{a.note}</Text>}
        </>
      ),
    },
    { header: 'Email', cell: (a) => a.email },
    { header: 'Mot de passe', cell: (a) => <code>{a.password}</code> },
    { header: '', cell: (a) => <Button variant="ghost" size="small" onClick={() => onUse(a)}>Utiliser</Button> },
  ]

  return (
    <div className={styles.demo}>
      <h2>Comptes de démonstration</h2>
      <Table compact columns={columns} rows={accounts} rowKey={(a) => a.email} />
      <Text tone="muted" size="small">Données en mémoire : elles sont réinitialisées à chaque rechargement de la page.</Text>
    </div>
  )
}
