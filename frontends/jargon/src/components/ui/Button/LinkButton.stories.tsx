import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router'
import LinkButton from './LinkButton'

const meta = {
  title: 'UI/LinkButton',
  component: LinkButton,
  args: { to: '/propose?term=OKR', children: 'Proposer' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['default', 'primary', 'danger', 'ghost'] },
    size: { control: 'inline-radio', options: ['normal', 'small'] },
  },
  decorators: [(Story) => <MemoryRouter><Story /></MemoryRouter>],
} satisfies Meta<typeof LinkButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Small: Story = { args: { size: 'small' } }

export const Primary: Story = { args: { variant: 'primary' } }
