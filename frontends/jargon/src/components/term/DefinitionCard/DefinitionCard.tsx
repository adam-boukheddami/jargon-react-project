import type { DefinitionDto } from '../../../mocks/api'
import { Button, Card } from '../../ui'
import UsageExample from '../UsageExample/UsageExample'
import styles from './DefinitionCard.module.scss'

export interface DefinitionCardProps {
  definition: DefinitionDto
  onToggleVote: () => void
}

export default function DefinitionCard({ definition, onToggleVote }: DefinitionCardProps) {
  const { text, example, authorName, helpful, votedByMe, mine } = definition
  return (
    <Card as="li" gap="small">
      <p>{text}</p>
      {example && <UsageExample>{example}</UsageExample>}
      <div className={styles.footer}>
        <span className={styles.meta}>par {authorName}</span>
        {mine
          ? <span className={styles.meta}>👍 {helpful}</span>
          : <Button variant={votedByMe ? 'primary' : 'default'} size="small" aria-pressed={votedByMe} onClick={onToggleVote}>👍 Utile ({helpful})</Button>}
      </div>
    </Card>
  )
}
