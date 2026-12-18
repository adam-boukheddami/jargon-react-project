import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import type { UserDto } from '../../../api/types'
import UserForm from './UserForm'

const bob: UserDto = { id: 'u-bob', email: 'bob@example.com', displayName: 'Bob Durand', role: 'USER', enabled: true }

const meta = {
  title: 'Users/UserForm',
  component: UserForm,
  args: { onSubmit: fn(async () => undefined), onCancel: fn() },
} satisfies Meta<typeof UserForm>

export default meta
type Story = StoryObj<typeof meta>

export const Create: Story = {}

export const Edit: Story = { args: { user: bob } }

export const EditSelf: Story = { args: { user: { ...bob, role: 'ADMIN' }, self: true } }

export const WithErrors: Story = {
  args: {
    error: 'Cet email est déjà utilisé',
    fieldErrors: { password: 'la taille doit être comprise entre 8 et 100' },
  },
}

export const Pending: Story = {
  args: { user: bob, onSubmit: fn(() => new Promise<void>(() => undefined)) },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Enregistrer' }))
    await expect(canvas.getByRole('button', { name: 'Enregistrement…' })).toBeDisabled()
  },
}

export const SubmitCreate: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(canvas.getByLabelText('Nom affiché'), 'Chloé Petit')
    await userEvent.type(canvas.getByLabelText('Email'), 'chloe@example.com')
    await userEvent.type(canvas.getByLabelText('Mot de passe initial'), 'chloe12345')
    await userEvent.selectOptions(canvas.getByLabelText('Rôle'), 'ADMIN')
    await userEvent.click(canvas.getByRole('button', { name: 'Créer' }))
    await expect(args.onSubmit).toHaveBeenCalledWith({ displayName: 'Chloé Petit', email: 'chloe@example.com', password: 'chloe12345', role: 'ADMIN', enabled: true })
  },
}

export const SubmitEdit: Story = {
  args: { user: bob },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Compte actif' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Enregistrer' }))
    await expect(args.onSubmit).toHaveBeenCalledWith({ displayName: 'Bob Durand', email: 'bob@example.com', password: '', role: 'USER', enabled: false })
  },
}
