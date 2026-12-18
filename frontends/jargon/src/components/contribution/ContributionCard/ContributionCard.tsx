import { Link } from 'react-router'
import type { ContributionDto } from '../../../mocks/api'
import { Card } from '../../ui'
import ContributionStatusBadge from '../ContributionStatusBadge/ContributionStatusBadge'
import styles from './ContributionCard.module.scss'

export interface ContributionCardProps {
  contribution: ContributionDto
}

export default function ContributionCard({ contribution }: ContributionCardProps) {
  const { status, termId, term, kind, text, reason } = contribution
  return (
    <Card as="article" gap="small">
      <div className={styles.header}>
        <span><strong>{status === 'PUBLISHED' ? <Link to={`/terms/${termId}`}>{term}</Link> : term}</strong> <span className={styles.kind}>{kind === 'TERM' ? 'nouveau terme' : 'définition'}</span></span>
        <ContributionStatusBadge status={status} />
      </div>
      <span className={styles.text}>{text}</span>
      {reason && <span className={styles.reason}>Motif : {reason}</span>}
    </Card>
  )
}
