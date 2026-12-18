import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter, Link } from 'react-router'
import Empty from './Empty'

const meta = {
  title: 'UI/Empty',
  component: Empty,
  args: { children: 'Rien à modérer.' },
} satisfies Meta<typeof Empty>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithAction: Story = {
  args: { children: <>Aucune contribution. <Link to="/propose">Proposer un terme</Link></> },
  decorators: [(Story) => <MemoryRouter><Story /></MemoryRouter>],
}
