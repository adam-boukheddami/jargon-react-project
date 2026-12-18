import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router'
import TermHeader from './TermHeader'

const meta = {
  title: 'Term/TermHeader',
  component: TermHeader,
  args: { term: 'MEP', expansion: 'Mise en production', teamOfOrigin: 'DevOps' },
  decorators: [(Story) => <MemoryRouter><Story /></MemoryRouter>],
} satisfies Meta<typeof TermHeader>

export default meta
type Story = StoryObj<typeof meta>

export const Complete: Story = {}

export const WithoutExpansion: Story = { args: { term: 'Réseau', expansion: null, teamOfOrigin: 'Infra' } }

export const WithoutTeam: Story = { args: { term: 'REX', expansion: "Retour d'expérience", teamOfOrigin: null } }

export const TermOnly: Story = { args: { term: 'Réseau', expansion: null, teamOfOrigin: null } }
