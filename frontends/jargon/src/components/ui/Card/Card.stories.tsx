import type { Meta, StoryObj } from '@storybook/react-vite'
import Badge from '../Badge/Badge'
import Button from '../Button/Button'
import Card from './Card'

const meta = {
  title: 'UI/Card',
  component: Card,
  argTypes: {
    as: { control: 'inline-radio', options: ['div', 'li', 'article', 'section', 'form'] },
    gap: { control: 'inline-radio', options: ['none', 'small', 'normal'] },
  },
  args: { children: <p>Aucun terme publié ne commence par « OKR ».</p> },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const SmallGap: Story = {
  args: {
    as: 'article',
    gap: 'small',
    children: (
      <>
        <strong>KPI <Badge>Nouveau terme</Badge></strong>
        <p>Indicateur suivi en comité de direction.</p>
        <span>Proposé par Bob Durand</span>
      </>
    ),
  },
}

export const Form: Story = {
  args: {
    as: 'form',
    gap: 'normal',
    onSubmit: (event) => event.preventDefault(),
    children: (
      <>
        <h2>Proposer une autre définition</h2>
        <textarea rows={3} aria-label="Définition" placeholder="Définition" />
        <Button type="submit">Envoyer en modération</Button>
      </>
    ),
  },
}

export const ListItem: Story = {
  render: () => (
    <ol>
      <Card as="li" gap="small"><p>Déploiement sur la production.</p></Card>
      <Card as="li" gap="small"><p>Publication sur les stores.</p></Card>
    </ol>
  ),
}
