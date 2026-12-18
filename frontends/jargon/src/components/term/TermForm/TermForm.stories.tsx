import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import type { TermSummary } from '../../../api/types'
import TermForm from './TermForm'

const relatedOptions: TermSummary[] = [
  { id: 't-ci', term: 'CI', expansion: 'Intégration continue', teamOfOrigin: 'DevOps', definitions: 1 },
  { id: 't-mep', term: 'MEP', expansion: 'Mise en production', teamOfOrigin: 'DevOps', definitions: 2 },
  { id: 't-po', term: 'PO', expansion: 'Product Owner', teamOfOrigin: 'Produit', definitions: 1 },
]

const meta = {
  title: 'Term/TermForm',
  component: TermForm,
  args: { relatedOptions, onSubmit: fn(async () => undefined) },
} satisfies Meta<typeof TermForm>

export default meta
type Story = StoryObj<typeof meta>

export const Empty: Story = {}

export const Prefilled: Story = { args: { initialTerm: 'OKR' } }

export const WithError: Story = { args: { initialTerm: 'MEP', error: 'Ce terme existe déjà' } }

export const WithFieldErrors: Story = {
  args: { fieldErrors: { term: 'ne doit pas être vide', definition: '2000 caractères maximum' } },
}

export const NoRelatedTerms: Story = { args: { relatedOptions: [] } }

export const Submit: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(canvas.getByLabelText('Terme'), 'OKR')
    await userEvent.type(canvas.getByLabelText('Définition'), 'Objectifs et résultats clés')
    await userEvent.selectOptions(canvas.getByLabelText('Termes liés'), ['t-po'])
    await userEvent.click(canvas.getByRole('button', { name: 'Proposer' }))
    await expect(args.onSubmit).toHaveBeenCalledWith({ term: 'OKR', expansion: '', teamOfOrigin: '', definition: 'Objectifs et résultats clés', example: '', relatedTermIds: ['t-po'] })
  },
}

export const Pending: Story = {
  args: { initialTerm: 'OKR', onSubmit: fn(() => new Promise<void>(() => undefined)) },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(canvas.getByLabelText('Définition'), 'Objectifs et résultats clés')
    await userEvent.click(canvas.getByRole('button', { name: 'Proposer' }))
    await expect(canvas.getByRole('button', { name: 'Envoi…' })).toBeDisabled()
  },
}
