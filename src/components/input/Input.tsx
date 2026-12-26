import { useState, type ComponentPropsWithRef, type ReactNode } from 'react'
import { cx } from '../../utils/cx.js'
import { useFieldProps } from '../form-field/context.js'
import '../form-field/FormField.css'

export type InputProps = Omit<ComponentPropsWithRef<'input'>, 'size'> & {
  size?: 'sm' | 'md' | 'lg'
  variant?: 'outline' | 'filled' | 'underline'
  invalid?: boolean
  fullWidth?: boolean
  startAdornment?: ReactNode
  endAdornment?: ReactNode
  /** Adds a show/hide button when type is "password". */
  passwordToggle?: boolean
}

export function Input({
  size = 'md',
  variant = 'outline',
  invalid,
  fullWidth,
  startAdornment,
  endAdornment,
  passwordToggle,
  type = 'text',
  className,
  style,
  ...props
}: InputProps) {
  const field = useFieldProps(props, invalid)
  const [visible, setVisible] = useState(false)

  return (
    <span
      className={cx(
        'kg-control',
        `kg-control--${size}`,
        `kg-control--${variant}`,
        fullWidth && 'kg-control--full',
        className,
      )}
      style={style}
    >
      {startAdornment}
      <input {...props} {...field} type={visible ? 'text' : type} />
      {passwordToggle && type === 'password' && (
        <button
          type="button"
          className="kg-control__button"
          aria-pressed={visible}
          aria-label="Show password"
          disabled={field.disabled}
          onClick={() => setVisible(!visible)}
        >
          {visible ? 'Hide' : 'Show'}
        </button>
      )}
      {endAdornment}
    </span>
  )
}
