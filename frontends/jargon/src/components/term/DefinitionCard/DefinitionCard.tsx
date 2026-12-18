import { useState } from 'react'
import type { DefinitionDto } from '../../../api/types'
import { Button, Card, Row, Text } from '../../ui'
import UsageExample from '../UsageExample/UsageExample'

export interface DefinitionCardProps {
  definition: DefinitionDto
  onToggleVote: () => Promise<void>
}

export default function DefinitionCard({ definition, onToggleVote }: DefinitionCardProps) {
  const { text, example, authorName, helpful, votedByMe, mine } = definition
  const [pending, setPending] = useState(false)

  async function toggle() {
    setPending(true)
    try {
      await onToggleVote()
    } finally {
      setPending(false)
    }
  }
  return (
    <Card as="li" gap="small">
      <p>{text}</p>
      {example && <UsageExample>{example}</UsageExample>}
      <Row justify="between">
        <Text as="span" tone="muted" size="small">par {authorName}</Text>
        {mine
          ? <Text as="span" tone="muted" size="small">👍 {helpful}</Text>
          : <Button variant={votedByMe ? 'primary' : 'default'} size="small" aria-pressed={votedByMe} disabled={pending} onClick={toggle}>👍 Utile ({helpful})</Button>}
      </Row>
    </Card>
  )
}
