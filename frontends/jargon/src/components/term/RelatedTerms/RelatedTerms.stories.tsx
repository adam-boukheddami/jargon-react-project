import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router'
import RelatedTerms from './RelatedTerms'

const meta = {
  title: 'Term/RelatedTerms',
  component: RelatedTerms,
  args: { related: [{ id: 't-ci', term: 'CI', expansion: 'Intégration continue' }] },
  decorators: [(Story) => <MemoryRouter><Story /></MemoryRouter>],
} satisfies Meta<typeof RelatedTerms>

export default meta
type Story = StoryObj<typeof meta>

export const One: Story = {}

export const Several: Story = {
  args: {
    related: [
      { id: 't-ci', term: 'CI', expansion: 'Intégration continue' },
      { id: 't-po', term: 'PO', expansion: 'Product Owner' },
      { id: 't-us', term: 'US', expansion: 'User story' },
    ],
  },
}

export const None: Story = { args: { related: [] } }
