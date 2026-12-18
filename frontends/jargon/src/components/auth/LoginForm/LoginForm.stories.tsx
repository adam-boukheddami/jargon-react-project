import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import LoginForm from './LoginForm'

const meta = {
  title: 'Auth/LoginForm',
  component: LoginForm,
  args: { onSubmit: fn() },
} satisfies Meta<typeof LoginForm>

export default meta
type Story = StoryObj<typeof meta>

export const Empty: Story = {}

export const Prefilled: Story = { args: { initialValues: { email: 'alice@example.com', password: 'alice123' } } }

export const WithError: Story = { args: { initialValues: { email: 'alice@example.com', password: 'mauvais' }, error: 'Email ou mot de passe incorrect' } }

export const Pending: Story = {
  args: { initialValues: { email: 'alice@example.com', password: 'alice123' }, onSubmit: fn(() => new Promise<void>(() => undefined)) },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Se connecter' }))
    await expect(canvas.getByRole('button', { name: 'Connexion…' })).toBeDisabled()
  },
}

export const Submit: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.type(canvas.getByLabelText('Email'), 'bob@example.com')
    await userEvent.type(canvas.getByLabelText('Mot de passe'), 'bob123')
    await userEvent.click(canvas.getByRole('button', { name: 'Se connecter' }))
    await expect(args.onSubmit).toHaveBeenCalledWith({ email: 'bob@example.com', password: 'bob123' })
  },
}
