import type { Meta, StoryObj } from '@storybook/react-vite'
import SearchIntro from './SearchIntro'

const meta = {
  title: 'Search/SearchIntro',
  component: SearchIntro,
} satisfies Meta<typeof SearchIntro>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
