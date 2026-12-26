import { useContext } from 'react'
import { ButtonGroupContext } from '../button-group/context.js'
import { cx } from '../../utils/cx.js'
import type { ButtonProps } from './Button.types.js'
import './Button.css'

export function Button({
  variant: ownVariant,
  size: ownSize,
  disabled: ownDisabled,
  fullWidth = false,
  type = 'button',
  className,
  ...props
}: ButtonProps) {
  // A surrounding ButtonGroup supplies defaults.
  const group = useContext(ButtonGroupContext)
  const variant = ownVariant ?? group.variant ?? 'primary'
  const size = ownSize ?? group.size ?? 'md'
  return (
    <button
      type={type}
      disabled={ownDisabled || group.disabled}
      className={cx(
        'kg-button',
        `kg-button--${variant}`,
        `kg-button--${size}`,
        fullWidth && 'kg-button--full',
        className,
      )}
      {...props}
    />
  )
}
