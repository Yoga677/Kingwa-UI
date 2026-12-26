import type { ReactNode } from 'react'
import type { Color } from '../../utils/color.js'
import { cx } from '../../utils/cx.js'
import './choice.css'

export interface ChoiceProps {
  label?: ReactNode
  description?: ReactNode
  size?: 'sm' | 'md' | 'lg'
  color?: Color
  labelPlacement?: 'start' | 'end'
}

/** The label wrapper around a native input. */
export function Choice({
  label,
  description,
  size = 'md',
  color = 'primary',
  labelPlacement = 'end',
  className,
  children,
}: ChoiceProps & { className?: string; children: ReactNode }) {
  return (
    <label
      className={cx(
        'kg-choice',
        `kg-choice--${size}`,
        `kg-color-${color}`,
        labelPlacement === 'start' && 'kg-choice--start',
        className,
      )}
    >
      {children}
      {(label || description) && (
        <span className="kg-choice__text">
          {label}
          {description && <span className="kg-choice__description">{description}</span>}
        </span>
      )}
    </label>
  )
}
