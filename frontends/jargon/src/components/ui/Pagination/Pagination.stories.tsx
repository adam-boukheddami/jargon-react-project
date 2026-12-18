import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { fn } from 'storybook/test'
import Pagination from './Pagination'

const meta = {
  title: 'UI/Pagination',
  component: Pagination,
  args: { page: 0, totalPages: 5, onPageChange: fn() },
} satisfies Meta<typeof Pagination>

export default meta
type Story = StoryObj<typeof meta>

export const FirstPage: Story = {}

export const MiddlePage: Story = { args: { page: 2 } }

export const LastPage: Story = { args: { page: 4 } }

export const SinglePage: Story = { args: { totalPages: 1 } }

export const Interactive: Story = {
  render: (args) => {
    const [page, setPage] = useState(0)
    return <Pagination {...args} page={page} onPageChange={(p) => { setPage(p); args.onPageChange(p) }} />
  },
}
