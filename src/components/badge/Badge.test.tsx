import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { Badge } from './Badge.js'

it('caps numbers and hides zero', () => {
  const { rerender } = render(<Badge content={120} />)
  expect(screen.getByText('99+')).toBeInTheDocument()
  rerender(<Badge content={0} />)
  expect(screen.queryByText('0')).not.toBeInTheDocument()
  rerender(<Badge content={0} showZero />)
  expect(screen.getByText('0')).toBeInTheDocument()
})
