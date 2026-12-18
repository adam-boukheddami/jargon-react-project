import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import type { DefinitionDto } from '../../../api/types'
import DefinitionList from './DefinitionList'

const definitions: DefinitionDto[] = [
  { id: 'd1', text: "Déploiement d'une nouvelle version sur l'environnement de production.", example: 'La MEP est prévue jeudi à 18 h.', authorName: 'Alice Martin', helpful: 2, votedByMe: true, mine: false },
  { id: 'd2', text: 'Côté équipe mobile : publication sur les stores.', example: null, authorName: 'Bob Durand', helpful: 1, votedByMe: false, mine: true },
  { id: 'd3', text: 'Mise en exploitation, dans le vocabulaire de la DSI historique.', example: null, authorName: 'Chloé Petit', helpful: 0, votedByMe: false, mine: false },
]

const meta = {
  title: 'Term/DefinitionList',
  component: DefinitionList,
  args: { definitions, onToggleVote: fn(async () => undefined) },
} satisfies Meta<typeof DefinitionList>

export default meta
type Story = StoryObj<typeof meta>

export const Several: Story = {}

export const Single: Story = { args: { definitions: definitions.slice(0, 1) } }
