import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import TextField from './TextField'

const meta = {
  title: 'UI/Field/TextField',
  component: TextField,
  args: { label: 'Terme', onChange: fn() },
} satisfies Meta<typeof TextField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Filled: Story = { args: { defaultValue: 'OKR' } }

export const Email: Story = { args: { label: 'Email', type: 'email', defaultValue: 'alice@example.com' } }

export const Password: Story = { args: { label: 'Mot de passe', type: 'password', defaultValue: 'alice123' } }

export const Required: Story = { args: { required: true, maxLength: 60 } }

export const WithHint: Story = { args: { label: 'Équipe d\'origine', hint: '60 caractères maximum' } }

export const WithError: Story = { args: { defaultValue: '', error: 'ne doit pas être vide' } }

export const Disabled: Story = { args: { defaultValue: 'MEP', disabled: true } }
