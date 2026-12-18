import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, TextField } from '../../ui'
import AuthLayout from './AuthLayout'

const meta = {
  title: 'Layout/AuthLayout',
  component: AuthLayout,
  args: {
    title: 'Jargon',
    subtitle: 'Le glossaire collectif des acronymes',
    children: (
      <>
        <TextField label="Email" type="email" />
        <Button variant="primary">Se connecter</Button>
      </>
    ),
  },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof AuthLayout>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithoutSubtitle: Story = { args: { subtitle: undefined } }
