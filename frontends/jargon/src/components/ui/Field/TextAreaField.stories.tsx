import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import TextAreaField from './TextAreaField'

const meta = {
  title: 'UI/Field/TextAreaField',
  component: TextAreaField,
  args: { label: 'Définition', rows: 3, onChange: fn() },
} satisfies Meta<typeof TextAreaField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Filled: Story = { args: { defaultValue: 'Déploiement d\'une nouvelle version sur l\'environnement de production.' } }

export const WithHint: Story = { args: { hint: 'Sera relue par un modérateur' } }

export const WithError: Story = { args: { error: 'ne doit pas être vide' } }
