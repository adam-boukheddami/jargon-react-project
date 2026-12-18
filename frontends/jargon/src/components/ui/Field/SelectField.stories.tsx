import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import SelectField from './SelectField'

const options = ['CI', 'MEP', 'PO', 'POC', 'RACI', 'US'].map((t) => <option key={t} value={t}>{t}</option>)

const meta = {
  title: 'UI/Field/SelectField',
  component: SelectField,
  args: { label: 'Termes liés', children: options, onChange: fn() },
} satisfies Meta<typeof SelectField>

export default meta
type Story = StoryObj<typeof meta>

export const Single: Story = {}

export const Multiple: Story = { args: { multiple: true, size: 5, defaultValue: ['CI', 'PO'] } }

export const WithError: Story = { args: { error: 'terme inconnu' } }
