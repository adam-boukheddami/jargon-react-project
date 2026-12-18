import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { expect, fn, userEvent, within } from 'storybook/test'
import LetterFilter from './LetterFilter'

const meta = {
  title: 'Glossary/LetterFilter',
  component: LetterFilter,
  args: { value: '', onChange: fn() },
} satisfies Meta<typeof LetterFilter>

export default meta
type Story = StoryObj<typeof meta>

export const All: Story = {}

export const LetterSelected: Story = { args: { value: 'M' } }

export const Interactive: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value)
    return <LetterFilter value={value} onChange={(l) => { setValue(l); args.onChange(l) }} />
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'R' }))
    await expect(args.onChange).toHaveBeenCalledWith('R')
    await expect(canvas.getByRole('button', { name: 'R' })).toHaveAttribute('aria-pressed', 'true')
    await expect(canvas.getByRole('button', { name: 'Tous' })).toHaveAttribute('aria-pressed', 'false')
  },
}
