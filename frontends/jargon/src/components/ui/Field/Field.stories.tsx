import type { Meta, StoryObj } from '@storybook/react-vite'
import Field from './Field'

const meta = {
  title: 'UI/Field/Field',
  component: Field,
  args: {
    label: 'Date',
    htmlFor: 'field-date',
    children: <input id="field-date" type="date" />,
  },
} satisfies Meta<typeof Field>

export default meta
type Story = StoryObj<typeof meta>

export const CustomControl: Story = {}

export const WithHint: Story = { args: { hint: 'Format jj/mm/aaaa' } }

export const WithError: Story = { args: { error: 'date invalide' } }
