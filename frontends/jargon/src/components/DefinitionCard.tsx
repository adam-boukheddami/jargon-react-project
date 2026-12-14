import { type DefinitionDto } from '../mocks/api'

export default function DefinitionCard({d, toggle} : 
    {d : DefinitionDto, toggle: (defId: string, voted: boolean) => void}) 
{
    return (
        <li key={d.id} className="card stack stack--small">
            <p>{d.text}</p>
            {d.example && <p className="example">« {d.example} »</p>}
            <div className="row row--between">
              <span className="small muted">par {d.authorName}</span>
              {d.mine ? <span className="small muted">👍 {d.helpful}</span>
                : <button className={`btn btn--small${d.votedByMe ? ' btn--primary' : ''}`} aria-pressed={d.votedByMe} onClick={() => toggle(d.id, d.votedByMe)}>👍 Utile ({d.helpful})</button>}
            </div>
        </li>
    )
}