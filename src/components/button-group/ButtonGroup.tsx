import type { ComponentPropsWithRef } from 'react'
import type { ButtonProps } from '../button/Button.types.js'
import { cx } from '../../utils/cx.js'
import { ButtonGroupContext } from './context.js'
import './ButtonGroup.css'

export type ButtonGroupProps = ComponentPropsWithRef<'div'> & {
  variant?: ButtonProps['variant']
  size?: ButtonProps['size']
  disabled?: boolean
  orientation?: 'horizontal' | 'vertical'
  /** Join the buttons into one control. */
  attached?: boolean
  /** Line between joined buttons. */
  divided?: boolean
  fullWidth?: boolean
  /** Equal-width buttons. */
  justified?: boolean
}

export function ButtonGroup({
  variant,
  size,
  disabled,
  orientation = 'horizontal',
  attached = true,
  divided = false,
  fullWidth = false,
  justified = false,
  className,
  ...props
}: ButtonGroupProps) {
  return (
    <ButtonGroupContext value={{ variant, size, disabled }}>
      <div
        role="group"
        {...props}
        className={cx(
          'kg-button-group',
          `kg-button-group--${orientation}`,
          attached && 'kg-button-group--attached',
          divided && 'kg-button-group--divided',
          (fullWidth || justified) && 'kg-button-group--full',
          justified && 'kg-button-group--justified',
          className,
        )}
      />
    </ButtonGroupContext>
  )
}
