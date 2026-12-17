import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import Button from './Button'

const meta = {
  title: 'UI/Button',
  component: Button,
  args: { children: 'Envoyer', onClick: fn() },
  argTypes: {
    variant: { control: 'inline-radio', options: ['default', 'primary', 'danger', 'ghost'] },
    size: { control: 'inline-radio', options: ['normal', 'small'] },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Primary: Story = { args: { variant: 'primary', children: 'Se connecter' } }

export const Danger: Story = { args: { variant: 'danger', children: 'Refuser' } }

export const Ghost: Story = { args: { variant: 'ghost', children: 'Déconnexion' } }

export const Small: Story = { args: { size: 'small', children: 'Suivant' } }

export const Disabled: Story = { args: { disabled: true, children: 'Précédent' } }

export const Toggle: Story = { args: { variant: 'primary', size: 'small', 'aria-pressed': true, children: '👍 Utile (3)' } }

export const Submit: Story = { args: { variant: 'primary', type: 'submit', children: 'Proposer' } }
