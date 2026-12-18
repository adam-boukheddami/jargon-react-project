import { useState } from 'react'
import type { ContributionDto } from '../../../mocks/api'
import { UsageExample } from '../../term'
import { Badge, Button, Card } from '../../ui'
import styles from './ModerationCard.module.scss'

export interface ModerationCardProps {
  contribution: ContributionDto
  onApprove: () => void
  onReject: (reason: string) => void
}

export default function ModerationCard({ contribution, onApprove, onReject }: ModerationCardProps) {
  const [reason, setReason] = useState('')
  const { term, expansion, kind, text, example, authorName } = contribution

  return (
    <Card as="article" gap="small">
      <div className={styles.header}>
        <span><strong>{term}</strong>{expansion && ` — ${expansion}`}</span>
        <Badge>{kind === 'TERM' ? 'Nouveau terme' : 'Nouvelle définition'}</Badge>
      </div>
      <p>{text}</p>
      {example && <UsageExample>{example}</UsageExample>}
      <span className={styles.meta}>Proposé par {authorName}</span>
      <div className={styles.actions}>
        <Button variant="primary" size="small" onClick={onApprove}>Publier</Button>
        <input className={styles.reason} placeholder="Motif du refus" value={reason} onChange={(e) => setReason(e.target.value)} aria-label="Motif du refus" />
        <Button variant="danger" size="small" onClick={() => onReject(reason)}>Refuser</Button>
      </div>
    </Card>
  )
}
