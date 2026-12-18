import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import DefinitionForm from './DefinitionForm'

const meta = {
  title: 'Term/DefinitionForm',
  component: DefinitionForm,
  args: { onSubmit: fn(async () => true) },
} satisfies Meta<typeof DefinitionForm>

export default meta
type Story = StoryObj<typeof meta>

export const Empty: Story = {}

export const SubmitSuccess: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(canvas.getByLabelText('Définition'), 'Mise en production')
    await userEvent.type(canvas.getByLabelText('Exemple'), 'MEP jeudi')
    await userEvent.click(canvas.getByRole('button', { name: 'Envoyer en modération' }))
    await expect(args.onSubmit).toHaveBeenCalledWith({ text: 'Mise en production', example: 'MEP jeudi' })
    await expect(canvas.getByLabelText('Définition')).toHaveValue('')
  },
}

export const SubmitFailure: Story = {
  args: { onSubmit: fn(async () => false) },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(canvas.getByLabelText('Définition'), 'Texte refusé')
    await userEvent.click(canvas.getByRole('button', { name: 'Envoyer en modération' }))
    await expect(canvas.getByLabelText('Définition')).toHaveValue('Texte refusé')
  },
}

export const Pending: Story = {
  args: { onSubmit: fn(() => new Promise<boolean>(() => undefined)) },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(canvas.getByLabelText('Définition'), 'Mise en production')
    await userEvent.click(canvas.getByRole('button', { name: 'Envoyer en modération' }))
    await expect(canvas.getByRole('button', { name: 'Envoi…' })).toBeDisabled()
  },
}
