import { cx } from '../../utils/cx.js'
import type { ButtonProps } from './Button.types.js'
import './Button.css'

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  type = 'button',
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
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
