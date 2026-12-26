import { useId, useState, type ComponentPropsWithRef, type ReactNode } from 'react'
import type { ChoiceProps } from '../checkbox/Choice.js'
import { cx } from '../../utils/cx.js'
import { RadioGroupContext } from './context.js'
import '../form-field/FormField.css'
import './RadioGroup.css'

export type RadioGroupProps = Omit<ComponentPropsWithRef<'fieldset'>, 'onChange'> & {
  label?: ReactNode
  helperText?: ReactNode
  error?: ReactNode
  name?: string
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  orientation?: 'horizontal' | 'vertical'
  size?: ChoiceProps['size']
  color?: ChoiceProps['color']
}

export function RadioGroup({
  label,
  helperText,
  error,
  name,
  value,
  defaultValue,
  onValueChange,
  orientation = 'vertical',
  size,
  color,
  className,
  children,
  ...props
}: RadioGroupProps) {
  const generated = useId()
  const [ownValue, setOwnValue] = useState(defaultValue)
  const message = error && error !== true ? error : helperText

  function select(next: string) {
    setOwnValue(next)
    onValueChange?.(next)
  }

  return (
    <fieldset
      {...props}
      className={cx('kg-field', className)}
      aria-describedby={message ? `${generated}-message` : undefined}
    >
      {label && <legend className="kg-field__label">{label}</legend>}
      <RadioGroupContext
        value={{
          name: name ?? generated,
          value: value ?? ownValue ?? '',
          invalid: Boolean(error),
          size,
          color,
          select,
        }}
      >
        <div className={cx('kg-radio-group', `kg-radio-group--${orientation}`)}>
          {children}
        </div>
      </RadioGroupContext>
      {message && (
        <span
          id={`${generated}-message`}
          className={cx('kg-field__message', Boolean(error) && 'kg-field__error')}
        >
          {message}
        </span>
      )}
    </fieldset>
  )
}
