import { Link } from 'react-router'
import type { TermSummary } from '../../../mocks/api'
import { Badge, Empty } from '../../ui'
import styles from './GlossaryList.module.scss'

export interface GlossaryListProps {
  terms: TermSummary[]
}

export default function GlossaryList({ terms }: GlossaryListProps) {
  if (terms.length === 0) return <Empty>Aucun terme.</Empty>
  return (
    <dl className={styles.glossary}>
      {terms.map((t) => (
        <div key={t.id} className={styles.item}>
          <dt><Link to={`/terms/${t.id}`}>{t.term}</Link>{t.teamOfOrigin && <Badge>{t.teamOfOrigin}</Badge>}</dt>
          <dd>{t.expansion ?? <span className={styles.missing}>—</span>} <span className={styles.count}>· {t.definitions} définition{t.definitions > 1 ? 's' : ''}</span></dd>
        </div>
      ))}
    </dl>
  )
}
