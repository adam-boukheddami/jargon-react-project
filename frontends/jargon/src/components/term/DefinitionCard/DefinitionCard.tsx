import type { DefinitionDto } from '../../../api/types'
import { Button, Card, Row, Text } from '../../ui'
import UsageExample from '../UsageExample/UsageExample'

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
      <Row justify="between">
        <Text as="span" tone="muted" size="small">par {authorName}</Text>
        {mine
          ? <Text as="span" tone="muted" size="small">👍 {helpful}</Text>
          : <Button variant={votedByMe ? 'primary' : 'default'} size="small" aria-pressed={votedByMe} onClick={onToggleVote}>👍 Utile ({helpful})</Button>}
      </Row>
    </Card>
  )
}
