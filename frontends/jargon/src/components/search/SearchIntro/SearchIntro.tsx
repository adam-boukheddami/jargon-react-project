import { Text } from '../../ui'
import styles from './SearchIntro.module.scss'

export default function SearchIntro() {
  return (
    <div className={styles.intro}>
      <h1>Que veut dire… ?</h1>
      <Text tone="muted">Tapez un acronyme ou un mot du jargon interne.</Text>
    </div>
  )
}
