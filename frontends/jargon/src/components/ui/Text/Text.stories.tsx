import type { Meta, StoryObj } from '@storybook/react-vite'
import Text from './Text'

const meta = {
  title: 'UI/Text',
  component: Text,
  args: { children: 'Tapez un acronyme ou un mot du jargon interne.' },
  argTypes: {
    as: { control: 'inline-radio', options: ['p', 'span', 'div'] },
    tone: { control: 'inline-radio', options: ['default', 'muted', 'danger', 'success'] },
    size: { control: 'inline-radio', options: ['normal', 'small'] },
  },
} satisfies Meta<typeof Text>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Muted: Story = { args: { tone: 'muted' } }

export const SmallMuted: Story = { args: { tone: 'muted', size: 'small', children: 'par Alice Martin' } }

export const Danger: Story = { args: { tone: 'danger', size: 'small', children: 'Motif : doublon' } }

export const Success: Story = { args: { tone: 'success', children: 'Publiée' } }

export const Inline: Story = {
  render: (args) => <p>MEP <Text {...args} as="span" tone="muted" size="small">· 2 définitions</Text></p>,
}
