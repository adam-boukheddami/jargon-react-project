import { Link } from 'react-router'
import { Text } from '../../ui'
import styles from './TermHeader.module.scss'

export interface TermHeaderProps {
  term: string
  expansion: string | null
  teamOfOrigin: string | null
}

export default function TermHeader({ term, expansion, teamOfOrigin }: TermHeaderProps) {
  return (
    <>
      <Link to="/glossary" className={styles.back}>← Glossaire</Link>
      <h1 className={styles.title}>{term}{expansion && <span className={styles.expansion}>{expansion}</span>}</h1>
      {teamOfOrigin && <Text as="span" tone="muted" size="small">Origine : {teamOfOrigin}</Text>}
    </>
  )
}
