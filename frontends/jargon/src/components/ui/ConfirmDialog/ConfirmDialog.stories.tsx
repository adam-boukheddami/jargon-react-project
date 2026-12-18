import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import ConfirmDialog from './ConfirmDialog'

const meta = {
  title: 'UI/ConfirmDialog',
  component: ConfirmDialog,
  parameters: { docs: { story: { inline: false, iframeHeight: 280 } } },
  args: {
    open: true,
    title: 'Supprimer l’utilisateur ?',
    confirmLabel: 'Supprimer',
    pendingLabel: 'Suppression…',
    onConfirm: fn(async () => undefined),
    onCancel: fn(),
    children: 'Bob Durand (bob@example.com) sera définitivement supprimé.',
  },
} satisfies Meta<typeof ConfirmDialog>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithError: Story = { args: { error: "L'application doit conserver au moins un administrateur actif" } }

export const Pending: Story = {
  args: { onConfirm: fn(() => new Promise<void>(() => undefined)) },
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body)
    await userEvent.click(body.getByRole('button', { name: 'Supprimer' }))
    await expect(body.getByRole('button', { name: 'Suppression…' })).toBeDisabled()
  },
}

export const Cancel: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement.ownerDocument.body).getByRole('button', { name: 'Annuler' }))
    await expect(args.onCancel).toHaveBeenCalled()
  },
}
