import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import LoadError from './LoadError'

const meta = {
  title: 'UI/LoadError',
  component: LoadError,
  args: { message: 'Impossible de joindre le serveur.', onRetry: fn() },
} satisfies Meta<typeof LoadError>

export default meta
type Story = StoryObj<typeof meta>

export const NetworkError: Story = {}

export const ServerError: Story = { args: { message: 'Service momentanément indisponible' } }

export const Retry: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Réessayer' }))
    await expect(args.onRetry).toHaveBeenCalled()
  },
}
