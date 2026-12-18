import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router'
import type { TermSummary } from '../../../mocks/api'
import GlossaryList from './GlossaryList'

const terms: TermSummary[] = [
  { id: 't-ci', term: 'CI', expansion: 'Intégration continue', teamOfOrigin: 'DevOps', definitions: 1 },
  { id: 't-mep', term: 'MEP', expansion: 'Mise en production', teamOfOrigin: 'DevOps', definitions: 2 },
  { id: 't-reseau', term: 'Réseau', expansion: null, teamOfOrigin: 'Infra', definitions: 1 },
  { id: 't-rex', term: 'REX', expansion: "Retour d'expérience", teamOfOrigin: null, definitions: 1 },
]

const meta = {
  title: 'Glossary/GlossaryList',
  component: GlossaryList,
  args: { terms },
  decorators: [(Story) => <MemoryRouter><Story /></MemoryRouter>],
} satisfies Meta<typeof GlossaryList>

export default meta
type Story = StoryObj<typeof meta>

export const Several: Story = {}

export const Single: Story = { args: { terms: terms.slice(1, 2) } }

export const Empty: Story = { args: { terms: [] } }
