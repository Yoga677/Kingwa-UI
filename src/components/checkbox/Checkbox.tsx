import { useEffect, useImperativeHandle, useRef, type ComponentPropsWithRef } from 'react'
import { useFieldProps } from '../form-field/context.js'
import { Choice, type ChoiceProps } from './Choice.js'

export type CheckboxProps = Omit<
  ComponentPropsWithRef<'input'>,
  'type' | 'size' | 'color'
> &
  ChoiceProps & {
    indeterminate?: boolean
    invalid?: boolean
    onCheckedChange?: (checked: boolean) => void
  }

export function Checkbox({
  label,
  description,
  size,
  color,
  labelPlacement,
  indeterminate = false,
  invalid,
  onCheckedChange,
  onChange,
  className,
  ref,
  ...props
}: CheckboxProps) {
  const field = useFieldProps(props, invalid)
  const input = useRef<HTMLInputElement>(null)
  useImperativeHandle(ref, () => input.current!)
  // indeterminate exists only as a DOM property.
  useEffect(() => {
    if (input.current) input.current.indeterminate = indeterminate
  })

  return (
    <Choice {...{ label, description, size, color, labelPlacement, className }}>
      <input
        {...props}
        {...field}
        ref={input}
        type="checkbox"
        onChange={(event) => {
          onChange?.(event)
          onCheckedChange?.(event.target.checked)
        }}
      />
    </Choice>
  )
}
