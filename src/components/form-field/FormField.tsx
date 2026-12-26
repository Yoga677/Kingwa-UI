import { useId, type ComponentPropsWithRef, type ReactNode } from 'react'
import { cx } from '../../utils/cx.js'
import { FieldContext } from './context.js'
import './FormField.css'

export type FormFieldProps = ComponentPropsWithRef<'div'> & {
  label?: ReactNode
  helperText?: ReactNode
  /** A message also marks the control invalid. */
  error?: ReactNode
  required?: boolean
  disabled?: boolean
}

export function FormField({
  label,
  helperText,
  error,
  required,
  disabled,
  id,
  className,
  children,
  ...props
}: FormFieldProps) {
  const generated = useId()
  const controlId = id ?? generated
  const message = error && error !== true ? error : helperText
  const messageId = message ? `${controlId}-message` : undefined

  return (
    <div {...props} className={cx('kg-field', className)}>
      {label && (
        <label className="kg-field__label" htmlFor={controlId}>
          {label}
          {required && <span aria-hidden="true"> *</span>}
        </label>
      )}
      <FieldContext
        value={{
          id: controlId,
          describedBy: messageId,
          invalid: Boolean(error),
          required,
          disabled,
        }}
      >
        {children}
      </FieldContext>
      {message && (
        <span
          id={messageId}
          className={cx('kg-field__message', Boolean(error) && 'kg-field__error')}
        >
          {message}
        </span>
      )}
    </div>
  )
}
