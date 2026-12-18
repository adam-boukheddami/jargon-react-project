import type { Meta, StoryObj } from '@storybook/react-vite'
import Badge from './Badge'

const meta = {
  title: 'UI/Badge',
  component: Badge,
  args: { children: 'DevOps' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['neutral', 'accent', 'success', 'warning', 'danger', 'info'] },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Neutral: Story = {}

export const Accent: Story = { args: { variant: 'accent', children: 'admin' } }

export const Success: Story = { args: { variant: 'success', children: 'Publiée' }, parameters: { a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } } } }

export const Warning: Story = { args: { variant: 'warning', children: 'En modération' } }

export const Danger: Story = { args: { variant: 'danger', children: 'Refusée' } }

export const Info: Story = { args: { variant: 'info', children: 'Nouveau' } }

export const AfterText: Story = {
  render: (args) => <span>Admin Démo <Badge {...args} /></span>,
  args: { variant: 'accent', children: 'admin' },
}
