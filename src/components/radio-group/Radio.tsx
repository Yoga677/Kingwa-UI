import { useContext, type ComponentPropsWithRef } from 'react'
import { Choice, type ChoiceProps } from '../checkbox/Choice.js'
import { RadioGroupContext } from './context.js'

export type RadioProps = Omit<
  ComponentPropsWithRef<'input'>,
  'type' | 'size' | 'color' | 'value'
> &
  ChoiceProps & { value: string }

export function Radio({
  label,
  description,
  size,
  color,
  labelPlacement,
  className,
  value,
  name,
  onChange,
  ...props
}: RadioProps) {
  const group = useContext(RadioGroupContext)

  return (
    <Choice
      {...{ label, description, labelPlacement, className }}
      size={size ?? group.size}
      color={color ?? group.color}
    >
      <input
        {...props}
        type="radio"
        value={value}
        name={name ?? group.name}
        // Inside a group the group decides what is checked.
        {...(group.select && { checked: group.value === value })}
        aria-invalid={group.invalid || undefined}
        onChange={(event) => {
          onChange?.(event)
          group.select?.(value)
        }}
      />
    </Choice>
  )
}
