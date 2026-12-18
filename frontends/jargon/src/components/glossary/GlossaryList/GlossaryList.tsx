import { Link } from 'react-router'
import type { TermSummary } from '../../../api/types'
import { Badge, Empty, Text } from '../../ui'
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
          <dd>{t.expansion ?? <Text as="span" tone="muted">—</Text>} <Text as="span" tone="muted" size="small">· {t.definitions} définition{t.definitions > 1 ? 's' : ''}</Text></dd>
        </div>
      ))}
    </dl>
  )
}
