import type { DemoAccount } from '../../../mocks/api'
import { Badge, Button, Table, type TableColumn } from '../../ui'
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
          {a.note && <div className={styles.note}>{a.note}</div>}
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
      <p className={styles.note}>Données en mémoire : elles sont réinitialisées à chaque rechargement de la page.</p>
    </div>
  )
}
