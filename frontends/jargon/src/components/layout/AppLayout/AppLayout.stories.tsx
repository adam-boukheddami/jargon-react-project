import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router'
import { fn } from 'storybook/test'
import { Empty, Page } from '../../ui'
import AppLayout from './AppLayout'

const meta = {
  title: 'Layout/AppLayout',
  component: AppLayout,
  args: {
    user: { id: 'u-mod', email: 'mod@example.com', displayName: 'Mona Modératrice', role: 'USER', enabled: true },
    onLogout: fn(),
    children: <Page narrow><h1>Modération</h1><Empty>Rien à modérer.</Empty></Page>,
  },
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <MemoryRouter initialEntries={['/moderation']}><Story /></MemoryRouter>],
} satisfies Meta<typeof AppLayout>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
