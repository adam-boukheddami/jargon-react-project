import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, fn, userEvent, within } from 'storybook/test'
import type { Suggestion } from '../../../api/types'
import SearchCombobox, { type SearchComboboxProps } from './SearchCombobox'

const suggestions: Suggestion[] = [
  { id: 't-po', term: 'PO', expansion: 'Product Owner' },
  { id: 't-poc', term: 'POC', expansion: 'Proof of concept' },
  { id: 't-reseau', term: 'Réseau', expansion: null },
]

function Controlled(args: SearchComboboxProps) {
  const [value, setValue] = useState(args.value)
  return <SearchCombobox {...args} value={value} onChange={(v) => { setValue(v); args.onChange(v) }} />
}

const meta = {
  title: 'Search/SearchCombobox',
  component: SearchCombobox,
  render: (args) => <Controlled {...args} />,
  args: { value: '', suggestions: null, onChange: fn(), onSelect: fn() },
  decorators: [(Story) => <div style={{ minHeight: 220 }}><Story /></div>],
} satisfies Meta<typeof SearchCombobox>

export default meta
type Story = StoryObj<typeof meta>

export const Idle: Story = {}

export const WithSuggestions: Story = {
  args: { value: 'po', suggestions },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('combobox'))
  },
}

export const NoResult: Story = { args: { value: 'zzz', suggestions: [] } }

export const KeyboardNavigation: Story = {
  parameters: { a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } } },
  args: { value: 'po', suggestions },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('combobox')
    await userEvent.click(input)
    await userEvent.keyboard('{ArrowDown}{ArrowDown}')
    await expect(canvas.getByRole('option', { name: /POC/ })).toHaveAttribute('aria-selected', 'true')
    await userEvent.keyboard('{Enter}')
    await expect(args.onSelect).toHaveBeenCalledWith(suggestions[1])
  },
}

export const EscapeCloses: Story = {
  args: { value: 'po', suggestions },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('combobox'))
    await userEvent.keyboard('{Escape}')
    await expect(canvas.getByRole('combobox')).toHaveAttribute('aria-expanded', 'false')
  },
}
