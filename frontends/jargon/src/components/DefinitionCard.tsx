import { type DefinitionDto } from '../mocks/api'
import { Button, Card } from './ui'

export default function DefinitionCard({d, toggle} : 
    {d : DefinitionDto, toggle: (defId: string, voted: boolean) => void}) 
{
    return (
        <Card as="li" gap="small">
            <p>{d.text}</p>
            {d.example && <p className="example">« {d.example} »</p>}
            <div className="row row--between">
              <span className="small muted">par {d.authorName}</span>
              {d.mine ? <span className="small muted">👍 {d.helpful}</span>
                : <Button variant={d.votedByMe ? 'primary' : 'default'} size="small" aria-pressed={d.votedByMe} onClick={() => toggle(d.id, d.votedByMe)}>👍 Utile ({d.helpful})</Button>}
            </div>
        </Card>
    )
}