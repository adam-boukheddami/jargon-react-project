import type { Meta, StoryObj } from '@storybook/react-vite'
import Button from '../Button/Button'
import Alert from './Alert'

const meta = {
  title: 'UI/Alert',
  component: Alert,
  argTypes: {
    variant: { control: 'inline-radio', options: ['error', 'success', 'info', 'warning'] },
  },
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

export const Error: Story = { args: { variant: 'error', children: 'Email ou mot de passe incorrect' } }

export const Success: Story = { args: { variant: 'success', children: '« KPI » : publié.' }, parameters: { a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } } } }

export const Info: Story = { args: { variant: 'info', children: 'Votre proposition sera publiée après validation.' } }

export const Warning: Story = { args: { variant: 'warning', children: 'Le serveur répond lentement.' } }

export const FieldErrors: Story = { args: { variant: 'error', children: 'term : ne doit pas être vide · definition : ne doit pas être vide' } }

export const WithAction: Story = {
  args: { variant: 'warning', children: 'Le serveur répond lentement.', action: <Button size="small">Réessayer</Button> },
}
