import type { Meta, StoryObj } from '@storybook/react-vite'
import Badge from '../Badge/Badge'
import Table, { type TableColumn } from './Table'

interface Row {
  query: string
  hits: number
  team: string | null
}

const rows: Row[] = [
  { query: 'OKR', hits: 7, team: 'Direction' },
  { query: 'TMA', hits: 4, team: null },
  { query: 'RGPD', hits: 12, team: 'Juridique' },
]

const columns: TableColumn<Row>[] = [
  { header: 'Recherche', cell: (r) => <strong>{r.query}</strong> },
  { header: 'Nombre', cell: (r) => r.hits, numeric: true },
  { header: 'Équipe', cell: (r) => (r.team ? <Badge>{r.team}</Badge> : '—') },
]

const meta = {
  title: 'UI/Table',
  component: Table<Row>,
  args: { columns, rows, rowKey: (r: Row) => r.query },
} satisfies Meta<typeof Table<Row>>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Compact: Story = { args: { compact: true } }

export const SingleRow: Story = { args: { rows: rows.slice(0, 1) } }

export const NoRows: Story = { args: { rows: [] } }

export const HiddenHeader: Story = {
  args: { columns: [...columns, { header: 'Action', hideHeader: true, cell: (r) => <button type="button">Voir {r.query}</button> }] },
}
