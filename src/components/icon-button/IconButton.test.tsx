import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { ButtonGroup } from '../button-group/ButtonGroup.js'
import { IconButton } from './IconButton.js'

it('toggles and reports pressed state', async () => {
  render(<IconButton aria-label="Star" icon="*" toggleable />)
  const button = screen.getByRole('button', { name: 'Star' })
  await userEvent.click(button)
  expect(button).toHaveAttribute('aria-pressed', 'true')
})

it('takes size and disabled from its group', () => {
  render(
    <ButtonGroup size="lg" disabled>
      <IconButton aria-label="Star" icon="*" />
    </ButtonGroup>,
  )
  const button = screen.getByRole('button')
  expect(button).toBeDisabled()
  expect(button).toHaveClass('kg-button--lg')
})
