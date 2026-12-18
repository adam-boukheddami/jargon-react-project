import { type FormEvent } from 'react'
import { Button, Card } from './ui'

export default function DefinitionForm({text, example, onChangeText, onChangeInput, onSubmit} : 
    {text: string, example: string, onChangeText: (value: React.SetStateAction<string>) => void, 
        onChangeInput: (value: React.SetStateAction<string>) => void, onSubmit: (event: FormEvent) => void}) {
    return (
        <Card as="form" gap="normal" onSubmit={onSubmit}>
        <h2>Proposer une autre définition</h2>
        <textarea rows={3} value={text} onChange={(e) => onChangeText(e.target.value)} placeholder="Définition" aria-label="Définition" required maxLength={2000} />
        <input value={example} onChange={(e) => onChangeInput(e.target.value)} placeholder="Exemple d'usage (facultatif)" aria-label="Exemple" />
        <Button type="submit">Envoyer en modération</Button>
      </Card>
    )
}