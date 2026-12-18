import type { Meta, StoryObj } from '@storybook/react-vite'
import ContributionStatusBadge from './ContributionStatusBadge'

const meta = {
  title: 'Contribution/ContributionStatusBadge',
  component: ContributionStatusBadge,
  argTypes: { status: { control: 'inline-radio', options: ['PENDING', 'PUBLISHED', 'REJECTED'] } },
  args: { status: 'PENDING' },
} satisfies Meta<typeof ContributionStatusBadge>

export default meta
type Story = StoryObj<typeof meta>

export const Pending: Story = {}

export const Published: Story = { args: { status: 'PUBLISHED' }, parameters: { a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } } } }

export const Rejected: Story = { args: { status: 'REJECTED' } }
