import type { ContributionStatus } from '../../../api/types'
import { Badge, type BadgeVariant } from '../../ui'

const STATUS: Record<ContributionStatus, { label: string; variant: BadgeVariant }> = {
  PENDING: { label: 'En modération', variant: 'warning' },
  PUBLISHED: { label: 'Publiée', variant: 'success' },
  REJECTED: { label: 'Refusée', variant: 'danger' },
}

export interface ContributionStatusBadgeProps {
  status: ContributionStatus
}

export default function ContributionStatusBadge({ status }: ContributionStatusBadgeProps) {
  return <Badge variant={STATUS[status].variant}>{STATUS[status].label}</Badge>
}
