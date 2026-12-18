import { Link } from 'react-router'
import type { Suggestion } from '../../../api/types'

export interface RelatedTermsProps {
  related: Suggestion[]
}

export default function RelatedTerms({ related }: RelatedTermsProps) {
  if (related.length === 0) return null
  return (
    <p>Voir aussi : {related.map((r, i) => <span key={r.id}>{i > 0 && ', '}<Link to={`/terms/${r.id}`}>{r.term}</Link></span>)}</p>
  )
}
