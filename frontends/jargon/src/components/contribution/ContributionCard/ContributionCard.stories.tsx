import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router'
import type { ContributionDto } from '../../../api/types'
import ContributionCard from './ContributionCard'

const pending: ContributionDto = {
  id: 't-kpi',
  kind: 'TERM',
  termId: 't-kpi',
  term: 'KPI',
  expansion: 'Key Performance Indicator',
  text: 'Indicateur suivi en comité de direction.',
  example: null,
  authorName: 'Bob Durand',
  status: 'PENDING',
  reason: null,
  createdAt: '2026-11-30T10:00:00Z',
}

const meta = {
  title: 'Contribution/ContributionCard',
  component: ContributionCard,
  args: { contribution: pending },
  decorators: [(Story) => <MemoryRouter><Story /></MemoryRouter>],
} satisfies Meta<typeof ContributionCard>

export default meta
type Story = StoryObj<typeof meta>

export const PendingTerm: Story = {}

export const PublishedDefinition: Story = {
  parameters: { a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } } },
  args: { contribution: { ...pending, id: 'd2', kind: 'DEFINITION', termId: 't-mep', term: 'MEP', text: 'Côté équipe mobile : publication sur les stores.', status: 'PUBLISHED' } },
}

export const Rejected: Story = {
  args: { contribution: { ...pending, status: 'REJECTED', reason: 'Doublon de « Indicateur »' } },
}
