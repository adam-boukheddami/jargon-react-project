import styles from './Loading.module.scss'

export interface LoadingProps {
  label?: string
}

export default function Loading({ label = 'Chargement…' }: LoadingProps) {
  return <div role="status" className={styles.loading}>{label}</div>
}
