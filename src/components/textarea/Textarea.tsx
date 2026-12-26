import { useState, type ComponentPropsWithRef } from 'react'
import { cx } from '../../utils/cx.js'
import { useFieldProps } from '../form-field/context.js'
import '../form-field/FormField.css'
import './Textarea.css'

export type TextareaProps = ComponentPropsWithRef<'textarea'> & {
  variant?: 'outline' | 'filled' | 'underline'
  invalid?: boolean
  fullWidth?: boolean
  resize?: 'none' | 'vertical' | 'both'
  /** Grow with the content. */
  autoResize?: boolean
  showCount?: boolean
}

export function Textarea({
  variant = 'outline',
  invalid,
  fullWidth,
  resize = 'vertical',
  autoResize,
  showCount,
  rows = 3,
  className,
  style,
  onChange,
  ...props
}: TextareaProps) {
  const field = useFieldProps(props, invalid)
  const [length, setLength] = useState(String(props.defaultValue ?? '').length)
  const count = props.value === undefined ? length : String(props.value).length

  return (
    <span
      className={cx(
        'kg-control',
        'kg-textarea',
        `kg-control--${variant}`,
        fullWidth && 'kg-control--full',
        className,
      )}
      style={style}
    >
      <textarea
        {...props}
        {...field}
        rows={rows}
        style={{ resize: autoResize ? 'none' : resize }}
        onChange={(event) => {
          const el = event.currentTarget
          setLength(el.value.length)
          if (autoResize) {
            el.style.height = 'auto'
            el.style.height = `${el.scrollHeight}px`
          }
          onChange?.(event)
        }}
      />
      {showCount && (
        <span className="kg-textarea__count">
          {count}
          {props.maxLength ? `/${props.maxLength}` : ''}
        </span>
      )}
    </span>
  )
}
