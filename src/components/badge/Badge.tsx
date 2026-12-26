import type { ComponentPropsWithRef, ReactNode } from 'react'
import type { Color } from '../../utils/color.js'
import { cx } from '../../utils/cx.js'
import './Badge.css'

export type BadgeProps = Omit<ComponentPropsWithRef<'span'>, 'content' | 'color'> & {
  content?: ReactNode
  /** Numbers above this show as "max+". */
  max?: number
  showZero?: boolean
  invisible?: boolean
  variant?: 'standard' | 'dot'
  appearance?: 'solid' | 'soft' | 'outline'
  color?: Color
  size?: 'sm' | 'md' | 'lg'
  placement?: 'top-end' | 'top-start' | 'bottom-end' | 'bottom-start'
  /** Shape of the wrapped element. */
  overlap?: 'rectangular' | 'circular'
  /** [x, y] nudge in pixels or CSS lengths. */
  offset?: [number | string, number | string]
  /** Ring that separates the badge from what it covers. */
  outline?: boolean
  prefixIcon?: ReactNode
  suffixIcon?: ReactNode
}

export function Badge({
  children,
  content,
  max = 99,
  showZero = false,
  invisible = false,
  variant = 'standard',
  appearance = 'solid',
  color = 'primary',
  size = 'md',
  placement = 'top-end',
  overlap = 'rectangular',
  offset,
  outline = true,
  prefixIcon,
  suffixIcon,
  className,
  style,
  ...props
}: BadgeProps) {
  const dot = variant === 'dot'
  const empty = content === undefined || content === null || content === ''
  const hidden = invisible || (!dot && (empty || (content === 0 && !showZero)))
  const wraps = children !== undefined && children !== null
  const label = typeof content === 'number' && content > max ? `${max}+` : content

  const badge = !hidden && (
    <span
      {...props}
      className={cx(
        'kg-badge',
        `kg-color-${color}`,
        `kg-badge--${appearance}`,
        `kg-badge--${size}`,
        dot && 'kg-badge--dot',
        wraps && `kg-badge--${placement}`,
        wraps && overlap === 'circular' && 'kg-badge--circular',
        wraps && outline && 'kg-badge--ring',
        className,
      )}
      style={{ translate: offset?.map(toLength).join(' '), ...style }}
    >
      {!dot && (
        <>
          {prefixIcon}
          {label}
          {suffixIcon}
        </>
      )}
    </span>
  )

  if (!wraps) return badge || null
  return (
    <span className="kg-badge-root">
      {children}
      {badge}
    </span>
  )
}

function toLength(value: number | string) {
  return typeof value === 'number' ? `${value}px` : value
}
