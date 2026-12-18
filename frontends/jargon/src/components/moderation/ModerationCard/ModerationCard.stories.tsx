import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import type { ContributionDto } from '../../../api/types'
import ModerationCard from './ModerationCard'

const newTerm: ContributionDto = {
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
  title: 'Moderation/ModerationCard',
  component: ModerationCard,
  args: { contribution: newTerm, onApprove: fn(async () => undefined), onReject: fn(async () => undefined) },
} satisfies Meta<typeof ModerationCard>

export default meta
type Story = StoryObj<typeof meta>

export const NewTerm: Story = {}

export const NewDefinition: Story = {
  args: {
    contribution: { ...newTerm, id: 'd12', kind: 'DEFINITION', termId: 't-sla', term: 'SLA', expansion: 'Service Level Agreement', text: 'Dans notre contrat : 99,9 % de disponibilité mensuelle.' },
  },
}

export const WithExample: Story = {
  args: { contribution: { ...newTerm, example: 'Le KPI du trimestre est le NPS.' } },
}

export const WithoutExpansion: Story = {
  args: { contribution: { ...newTerm, term: 'Réseau', expansion: null } },
}

export const Reject: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(canvas.getByLabelText('Motif du refus'), 'Doublon')
    await userEvent.click(canvas.getByRole('button', { name: 'Refuser' }))
    await expect(args.onReject).toHaveBeenCalledWith('Doublon')
  },
}

export const Approve: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Publier' }))
    await expect(args.onApprove).toHaveBeenCalled()
  },
}

export const Pending: Story = {
  args: { onApprove: fn(() => new Promise<void>(() => undefined)) },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Publier' }))
    await expect(canvas.getByRole('button', { name: 'Publication…' })).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'Refuser' })).toBeDisabled()
  },
}
