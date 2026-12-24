import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button.js'

const meta = {
  title: 'Actions/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Save changes' },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}
export const Secondary: Story = { args: { variant: 'secondary' } }
export const Outline: Story = { args: { variant: 'outline' } }
export const Soft: Story = { args: { variant: 'soft' } }
export const Disabled: Story = { args: { disabled: true } }
