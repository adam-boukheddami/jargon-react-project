import { useState } from 'react'
import { type ContributionDto } from '../mocks/api'

export default function ModerationCard({contribution, onApprove, onReject}
    : {contribution: ContributionDto,
        onApprove: () => void,
        onReject: (reason: string) => void,
    }) {
    const [reason, setReason] = useState('')

    return (
        <div className="card stack stack--small">
            <div className="row row--between">
                <span><strong>{contribution.term}</strong>{contribution.expansion && ` — ${contribution.expansion}`}</span>
                <span className="badge">{contribution.kind === 'TERM' ? 'Nouveau terme' : 'Nouvelle définition'}</span>
            </div>
            <p>{contribution.text}</p>
            {contribution.example && <p className="example">« {contribution.example} »</p>}
            <span className="small muted">Proposé par {contribution.authorName}</span>
            <div className="row row--wrap">
                <button className="btn btn--primary btn--small" onClick={onApprove}>Publier</button>
                <input className="grow" placeholder="Motif du refus" value={reason} onChange={(e) => setReason(e.target.value)} aria-label="Motif du refus" />
                <button className="btn btn--danger btn--small" onClick={() => onReject(reason)}>Refuser</button>
            </div>
        </div>
    )
}
