import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import type { UserDto } from '../../../api/types'
import UserTable from './UserTable'

const users: UserDto[] = [
  { id: 'u-admin', email: 'admin@example.com', displayName: 'Admin Démo', role: 'ADMIN', enabled: true },
  { id: 'u-alice', email: 'alice@example.com', displayName: 'Alice Martin', role: 'USER', enabled: true },
  { id: 'u-bob', email: 'bob@example.com', displayName: 'Bob Durand', role: 'USER', enabled: false },
]

const meta = {
  title: 'Users/UserTable',
  component: UserTable,
  args: { users, currentUserId: 'u-admin', onEdit: fn(), onDelete: fn() },
  parameters: { a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } } },
} satisfies Meta<typeof UserTable>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const SingleUser: Story = { args: { users: users.slice(0, 1) } }

export const Edit: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Modifier Bob Durand' }))
    await expect(args.onEdit).toHaveBeenCalledWith(users[2])
  },
}

export const CannotDeleteSelf: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('button', { name: 'Supprimer Admin Démo' })).toBeDisabled()
    await userEvent.click(canvas.getByRole('button', { name: 'Supprimer Alice Martin' }))
    await expect(args.onDelete).toHaveBeenCalledWith(users[1])
  },
}
