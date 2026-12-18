import clsx from 'clsx'
import type { ReactNode } from 'react'
import styles from './Table.module.scss'

export interface TableColumn<T> {
  header: ReactNode
  cell: (row: T) => ReactNode
  numeric?: boolean
  hideHeader?: boolean
}

export interface TableProps<T> {
  columns: TableColumn<T>[]
  rows: T[]
  rowKey: (row: T) => string
  compact?: boolean
}

export default function Table<T>({ columns, rows, rowKey, compact = false }: TableProps<T>) {
  return (
    <table className={clsx(styles.table, compact && styles.compact)}>
      <thead>
        <tr>
          {columns.map((c, i) => <th key={i} className={clsx(c.numeric && styles.numeric)}>{c.hideHeader ? <span className={styles.visuallyHidden}>{c.header}</span> : c.header}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={rowKey(row)}>
            {columns.map((c, i) => <td key={i} className={clsx(c.numeric && styles.numeric)}>{c.cell(row)}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
