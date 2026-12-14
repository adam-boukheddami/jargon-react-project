import { mockApi, type ContributionDto } from '../mocks/api'

export default function ModerationCard({contribution, reasons, onReasonsChange, onClick} 
    : {contribution: ContributionDto, reasons: Record<string, string>, 
        onClick: (action: () => Promise<ContributionDto>) => Promise<void>,
        onReasonsChange: (value: React.SetStateAction<Record<string, string>>) => void
    }) {
    return (
        <div key={contribution.id} className="card stack stack--small">
            <div className="row row--between">
                <span><strong>{contribution.term}</strong>{contribution.expansion && ` — ${contribution.expansion}`}</span>
                <span className="badge">{contribution.kind === 'TERM' ? 'Nouveau terme' : 'Nouvelle définition'}</span>
            </div>
            <p>{contribution.text}</p>
            {contribution.example && <p className="example">« {contribution.example} »</p>}
            <span className="small muted">Proposé par {contribution.authorName}</span>
            <div className="row row--wrap">
                <button className="btn btn--primary btn--small" onClick={() => onClick(() => mockApi.approve(contribution.id))}>Publier</button>
                <input className="grow" placeholder="Motif du refus" value={reasons[contribution.id] ?? ''} onChange={(e) => onReasonsChange({ ...reasons, [contribution.id]: e.target.value })} aria-label="Motif du refus" />
                <button className="btn btn--danger btn--small" onClick={() => onClick(() => mockApi.reject(contribution.id, reasons[contribution.id] ?? ''))}>Refuser</button>
            </div>
        </div>
    )
}