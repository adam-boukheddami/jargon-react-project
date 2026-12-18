import styles from './UsageExample.module.scss'

export interface UsageExampleProps {
  children: string
}

export default function UsageExample({ children }: UsageExampleProps) {
  return <p className={styles.example}>« {children} »</p>
}
