import type { ComponentPropsWithRef } from 'react'
import { useFieldProps } from '../form-field/context.js'
import { Choice, type ChoiceProps } from '../checkbox/Choice.js'
import './Switch.css'

export type SwitchProps = Omit<
  ComponentPropsWithRef<'input'>,
  'type' | 'size' | 'color'
> &
  ChoiceProps & {
    invalid?: boolean
    loading?: boolean
    onCheckedChange?: (checked: boolean) => void
  }

export function Switch({
  label,
  description,
  size,
  color,
  labelPlacement,
  invalid,
  loading,
  onCheckedChange,
  onChange,
  className,
  ...props
}: SwitchProps) {
  const field = useFieldProps(props, invalid)

  return (
    <Choice {...{ label, description, size, color, labelPlacement, className }}>
      <input
        {...props}
        {...field}
        type="checkbox"
        role="switch"
        className="kg-switch"
        disabled={field.disabled || loading}
        aria-busy={loading || undefined}
        onChange={(event) => {
          onChange?.(event)
          onCheckedChange?.(event.target.checked)
        }}
      />
    </Choice>
  )
}
