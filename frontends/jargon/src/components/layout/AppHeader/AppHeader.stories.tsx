import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router'
import { expect, fn, userEvent, within } from 'storybook/test'
import AppHeader from './AppHeader'

const meta = {
  title: 'Layout/AppHeader',
  component: AppHeader,
  args: {
    user: { id: 'u-alice', email: 'alice@example.com', displayName: 'Alice Martin', role: 'USER', enabled: true },
    onLogout: fn(),
  },
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <MemoryRouter initialEntries={['/glossary']}><Story /></MemoryRouter>],
} satisfies Meta<typeof AppHeader>

export default meta
type Story = StoryObj<typeof meta>

export const User: Story = {}

export const Admin: Story = {
  args: { user: { id: 'u-admin', email: 'admin@example.com', displayName: 'Admin Démo', role: 'ADMIN', enabled: true } },
}

export const Logout: Story = {
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Déconnexion' }))
    await expect(args.onLogout).toHaveBeenCalled()
  },
}

export const AdminLinksToUsers: Story = {
  args: Admin.args,
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('link', { name: 'Gérer les utilisateurs' })).toHaveAttribute('href', '/users')
  },
}

export const UserHasNoUsersLink: Story = {
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole('link', { name: 'Gérer les utilisateurs' })).toBeNull()
  },
}
