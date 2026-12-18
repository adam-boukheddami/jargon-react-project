import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import type { DemoAccount } from '../../../api/types'
import DemoAccounts from './DemoAccounts'

const accounts: DemoAccount[] = [
  { email: 'admin@example.com', password: 'admin123', displayName: 'Admin Démo', role: 'ADMIN', note: 'recherches sans résultat' },
  { email: 'mod@example.com', password: 'mod123', displayName: 'Mona Modératrice', role: 'USER', note: 'MODERATOR, deux contributions en attente' },
  { email: 'bob@example.com', password: 'bob123', displayName: 'Bob Durand', role: 'USER' },
]

const meta = {
  title: 'Auth/DemoAccounts',
  component: DemoAccounts,
  args: { accounts, footnote: 'Données en mémoire : elles sont réinitialisées à chaque rechargement de la page.', onUse: fn() },
} satisfies Meta<typeof DemoAccounts>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const SingleAccount: Story = { args: { accounts: accounts.slice(2) } }

export const SeededBackend: Story = { args: { footnote: 'Comptes créés par le script de démonstration (npm run seed).' } }

export const UseAccount: Story = {
  play: async ({ args, canvasElement }) => {
    const row = within(canvasElement).getByRole('row', { name: /bob@example.com/ })
    await userEvent.click(within(row).getByRole('button', { name: 'Utiliser' }))
    await expect(args.onUse).toHaveBeenCalledWith(accounts[2])
  },
}
