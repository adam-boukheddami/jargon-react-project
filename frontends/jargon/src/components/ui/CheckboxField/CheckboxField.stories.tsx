import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import CheckboxField from './CheckboxField'

const meta = {
  title: 'UI/CheckboxField',
  component: CheckboxField,
  args: { label: 'Compte actif', onChange: fn() },
} satisfies Meta<typeof CheckboxField>

export default meta
type Story = StoryObj<typeof meta>

export const Unchecked: Story = {}

export const Checked: Story = { args: { defaultChecked: true } }

export const WithHint: Story = { args: { defaultChecked: true, hint: 'Un compte désactivé ne peut plus se connecter.' } }

export const Disabled: Story = { args: { defaultChecked: true, disabled: true, hint: 'Vous ne pouvez pas désactiver votre propre compte.' } }

export const Toggle: Story = {
  play: async ({ args, canvasElement }) => {
    const checkbox = within(canvasElement).getByRole('checkbox', { name: 'Compte actif' })
    await userEvent.click(checkbox)
    await expect(checkbox).toBeChecked()
    await expect(args.onChange).toHaveBeenCalled()
  },
}
