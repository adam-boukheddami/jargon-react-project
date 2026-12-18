import type { DefinitionDto } from '../../../api/types'
import DefinitionCard from '../DefinitionCard/DefinitionCard'
import styles from './DefinitionList.module.scss'

export interface DefinitionListProps {
  definitions: DefinitionDto[]
  onToggleVote: (definition: DefinitionDto) => Promise<void>
}

export default function DefinitionList({ definitions, onToggleVote }: DefinitionListProps) {
  return (
    <ol className={styles.definitions}>
      {definitions.map((d) => (
        <DefinitionCard key={d.id} definition={d} onToggleVote={() => onToggleVote(d)} />
      ))}
    </ol>
  )
}
