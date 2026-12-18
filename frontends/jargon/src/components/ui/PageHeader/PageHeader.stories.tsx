import type { Meta, StoryObj } from '@storybook/react-vite'
import Button from '../Button/Button'
import PageHeader from './PageHeader'

const meta = {
  title: 'UI/PageHeader',
  component: PageHeader,
  args: { title: 'Glossaire' },
} satisfies Meta<typeof PageHeader>

export default meta
type Story = StoryObj<typeof meta>

export const TitleOnly: Story = {}

export const WithSearch: Story = {
  args: { actions: <input type="search" placeholder="Filtrer…" aria-label="Filtrer le glossaire" /> },
}

export const WithDescriptionAndAction: Story = {
  args: { title: 'Utilisateurs', description: 'Comptes ayant accès à la plateforme', actions: <Button variant="primary">Nouvel utilisateur</Button> },
}
