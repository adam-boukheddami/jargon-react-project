import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import DefinitionCard from './DefinitionCard'

const meta = {
  title: 'Term/DefinitionCard',
  component: DefinitionCard,
  args: {
    definition: {
      id: 'd1',
      text: "Déploiement d'une nouvelle version sur l'environnement de production.",
      example: 'La MEP est prévue jeudi à 18 h.',
      authorName: 'Alice Martin',
      helpful: 2,
      votedByMe: false,
      mine: false,
    },
    onToggleVote: fn(),
  },
  decorators: [(Story) => <ol><Story /></ol>],
} satisfies Meta<typeof DefinitionCard>

export default meta
type Story = StoryObj<typeof meta>

export const NotVoted: Story = {}

export const Voted: Story = { args: { definition: { ...meta.args.definition, votedByMe: true, helpful: 3 } } }

export const Mine: Story = { args: { definition: { ...meta.args.definition, mine: true, authorName: 'Bob Durand' } } }

export const WithoutExample: Story = { args: { definition: { ...meta.args.definition, example: null } } }

export const NoVotes: Story = { args: { definition: { ...meta.args.definition, helpful: 0, example: null } } }
