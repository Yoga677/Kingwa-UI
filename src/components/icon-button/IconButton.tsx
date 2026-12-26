import { useState, type MouseEvent, type ReactNode } from 'react'
import { cx } from '../../utils/cx.js'
import { Button } from '../button/Button.js'
import type { ButtonProps } from '../button/Button.types.js'
import './IconButton.css'

export type IconButtonProps = Omit<
  ButtonProps,
  'fullWidth' | 'aria-label' | 'onToggle'
> & {
  /** Required: an icon has no text of its own. */
  'aria-label': string
  icon?: ReactNode
  circle?: boolean
  /** Pull the button to the edge of its container. */
  edge?: 'start' | 'end' | false
  loading?: boolean
  loadingIndicator?: ReactNode
  toggleable?: boolean
  active?: boolean
  defaultActive?: boolean
  onToggle?: (active: boolean, event: MouseEvent<HTMLButtonElement>) => void
}

export function IconButton({
  icon,
  children,
  circle = false,
  edge = false,
  loading = false,
  loadingIndicator,
  toggleable = false,
  active,
  defaultActive = false,
  onToggle,
  onClick,
  disabled,
  variant,
  className,
  ...props
}: IconButtonProps) {
  const [ownActive, setOwnActive] = useState(defaultActive)
  const isActive = active ?? ownActive

  return (
    <Button
      {...props}
      variant={variant ?? 'ghost'}
      disabled={disabled || loading || undefined}
      aria-busy={loading || undefined}
      aria-pressed={toggleable || active !== undefined ? isActive : undefined}
      className={cx(
        'kg-icon-button',
        circle && 'kg-icon-button--circle',
        edge && `kg-icon-button--edge-${edge}`,
        className,
      )}
      onClick={(event) => {
        onClick?.(event)
        if (!toggleable || event.defaultPrevented) return
        setOwnActive(!isActive)
        onToggle?.(!isActive, event)
      }}
    >
      {loading
        ? (loadingIndicator ?? <span className="kg-spinner" aria-hidden="true" />)
        : (icon ?? children)}
    </Button>
  )
}
