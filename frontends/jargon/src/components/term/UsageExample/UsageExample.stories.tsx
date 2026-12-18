import type { Meta, StoryObj } from '@storybook/react-vite'
import UsageExample from './UsageExample'

const meta = {
  title: 'Term/UsageExample',
  component: UsageExample,
  args: { children: 'La MEP est prévue jeudi à 18 h.' },
} satisfies Meta<typeof UsageExample>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Long: Story = { args: { children: 'On fait un POC de deux jours avant de choisir entre les deux bibliothèques, puis on présente le résultat en comité.' } }
