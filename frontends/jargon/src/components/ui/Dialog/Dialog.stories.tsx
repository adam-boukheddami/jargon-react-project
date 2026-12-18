import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, within } from 'storybook/test'
import Text from '../Text/Text'
import Dialog from './Dialog'

const meta = {
  title: 'UI/Dialog',
  component: Dialog,
  parameters: { docs: { story: { inline: false, iframeHeight: 320 } } },
  args: {
    open: true,
    title: 'Modifier un utilisateur',
    onClose: fn(),
    children: <Text>Contenu de la boîte de dialogue.</Text>,
  },
} satisfies Meta<typeof Dialog>

export default meta
type Story = StoryObj<typeof meta>

export const Open: Story = {}

export const Closed: Story = { args: { open: false } }

export const CancelCloses: Story = {
  play: async ({ args, canvasElement }) => {
    const dialog = within(canvasElement.ownerDocument.body).getByRole('dialog', { name: 'Modifier un utilisateur' })
    await expect(dialog).toBeVisible()
    dialog.dispatchEvent(new Event('cancel', { cancelable: true }))
    await expect(args.onClose).toHaveBeenCalled()
    await expect(dialog).toBeVisible()
  },
}
