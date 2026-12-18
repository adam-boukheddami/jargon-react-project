import { useState } from 'react'
import type { ContributionDto } from '../../../api/types'
import { UsageExample } from '../../term'
import { Badge, Button, Card, Row, Text } from '../../ui'
import styles from './ModerationCard.module.scss'

export interface ModerationCardProps {
  contribution: ContributionDto
  onApprove: () => Promise<void>
  onReject: (reason: string) => Promise<void>
}

export default function ModerationCard({ contribution, onApprove, onReject }: ModerationCardProps) {
  const [reason, setReason] = useState('')
  const [pending, setPending] = useState<'approve' | 'reject' | null>(null)
  const { term, expansion, kind, text, example, authorName } = contribution

  async function decide(action: 'approve' | 'reject') {
    setPending(action)
    try {
      await (action === 'approve' ? onApprove() : onReject(reason))
    } finally {
      setPending(null)
    }
  }

  return (
    <Card as="article" gap="small">
      <Row justify="between">
        <span><strong>{term}</strong>{expansion && ` — ${expansion}`}</span>
        <Badge>{kind === 'TERM' ? 'Nouveau terme' : 'Nouvelle définition'}</Badge>
      </Row>
      <p>{text}</p>
      {example && <UsageExample>{example}</UsageExample>}
      <Text as="span" tone="muted" size="small">Proposé par {authorName}</Text>
      <Row>
        <Button variant="primary" size="small" disabled={pending !== null} onClick={() => decide('approve')}>{pending === 'approve' ? 'Publication…' : 'Publier'}</Button>
        <input className={styles.reason} placeholder="Motif du refus" value={reason} onChange={(e) => setReason(e.target.value)} aria-label="Motif du refus" />
        <Button variant="danger" size="small" disabled={pending !== null} onClick={() => decide('reject')}>{pending === 'reject' ? 'Refus…' : 'Refuser'}</Button>
      </Row>
    </Card>
  )
}
