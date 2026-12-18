import type { Meta, StoryObj } from '@storybook/react-vite'
import Card from '../Card/Card'
import Page from './Page'

const meta = {
  title: 'UI/Page',
  component: Page,
  args: {
    children: (
      <>
        <h1>Mes contributions</h1>
        <Card><p>Première carte</p></Card>
        <Card><p>Deuxième carte</p></Card>
      </>
    ),
  },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>

export const Wide: Story = {}

export const Narrow: Story = { args: { narrow: true } }
