import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { Avatar } from './Avatar.js'
import { AvatarGroup } from './AvatarGroup.js'

it('falls back to the first letter when the image fails', () => {
  render(<Avatar src="x.png" alt="yoga" />)
  fireEvent.error(screen.getByRole('img'))
  expect(screen.getByRole('img', { name: 'yoga' })).toHaveTextContent('Y')
})

it('shows the surplus count', () => {
  render(
    <AvatarGroup max={3}>
      <Avatar>A</Avatar>
      <Avatar>B</Avatar>
      <Avatar>C</Avatar>
      <Avatar>D</Avatar>
    </AvatarGroup>,
  )
  expect(screen.getByText('+2')).toBeInTheDocument()
})
