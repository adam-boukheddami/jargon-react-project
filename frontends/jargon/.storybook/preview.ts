import type { Preview } from '@storybook/react-vite'
import '../src/styles/main.scss'

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    a11y: { test: 'error' },
  },
}

export default preview
