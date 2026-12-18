import { Link } from 'react-router'
import type { ContributionDto } from '../../../mocks/api'
import { Card, Row, Text } from '../../ui'
import ContributionStatusBadge from '../ContributionStatusBadge/ContributionStatusBadge'

export interface ContributionCardProps {
  contribution: ContributionDto
}

export default function ContributionCard({ contribution }: ContributionCardProps) {
  const { status, termId, term, kind, text, reason } = contribution
  return (
    <Card as="article" gap="small">
      <Row justify="between">
        <span><strong>{status === 'PUBLISHED' ? <Link to={`/terms/${termId}`}>{term}</Link> : term}</strong> <Text as="span" tone="muted" size="small">{kind === 'TERM' ? 'nouveau terme' : 'définition'}</Text></span>
        <ContributionStatusBadge status={status} />
      </Row>
      <Text as="span" size="small">{text}</Text>
      {reason && <Text as="span" tone="danger" size="small">Motif : {reason}</Text>}
    </Card>
  )
}
