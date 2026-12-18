import { useState, type FormEvent } from 'react'
import { Button, Card } from '../../ui'

export interface DefinitionFormValues {
  text: string
  example: string
}

export interface DefinitionFormProps {
  onSubmit: (values: DefinitionFormValues) => Promise<boolean>
}

export default function DefinitionForm({ onSubmit }: DefinitionFormProps) {
  const [text, setText] = useState('')
  const [example, setExample] = useState('')
  const [pending, setPending] = useState(false)

  async function submit(event: FormEvent) {
    event.preventDefault()
    setPending(true)
    try {
      if (await onSubmit({ text, example })) {
        setText('')
        setExample('')
      }
    } finally {
      setPending(false)
    }
  }

  return (
    <Card as="form" gap="normal" onSubmit={submit}>
      <h2>Proposer une autre définition</h2>
      <textarea rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder="Définition" aria-label="Définition" required maxLength={2000} />
      <input value={example} onChange={(e) => setExample(e.target.value)} placeholder="Exemple d'usage (facultatif)" aria-label="Exemple" />
      <Button type="submit" disabled={pending}>{pending ? 'Envoi…' : 'Envoyer en modération'}</Button>
    </Card>
  )
}
