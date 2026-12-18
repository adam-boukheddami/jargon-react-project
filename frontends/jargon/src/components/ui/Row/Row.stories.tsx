import type { Meta, StoryObj } from '@storybook/react-vite'
import Badge from '../Badge/Badge'
import Button from '../Button/Button'
import Row from './Row'

const meta = {
  title: 'UI/Row',
  component: Row,
  args: {
    children: (
      <>
        <Button variant="primary" size="small">Publier</Button>
        <Button variant="danger" size="small">Refuser</Button>
      </>
    ),
  },
  argTypes: { justify: { control: 'inline-radio', options: ['start', 'between'] } },
} satisfies Meta<typeof Row>

export default meta
type Story = StoryObj<typeof meta>

export const Start: Story = {}

export const Between: Story = {
  args: { justify: 'between', children: <><strong>KPI</strong><Badge>Nouveau terme</Badge></> },
}
