import { createContext, useContext } from 'react'

export interface FieldState {
  id?: string
  describedBy?: string
  invalid?: boolean
  required?: boolean
  disabled?: boolean
}

export const FieldContext = createContext<FieldState>({})

interface ControlProps {
  id?: string
  required?: boolean
  disabled?: boolean
  'aria-describedby'?: string
}

/** Merges a control's own props with what the surrounding FormField provides. */
export function useFieldProps(props: ControlProps, invalid?: boolean) {
  const field = useContext(FieldContext)
  return {
    id: props.id ?? field.id,
    required: props.required ?? field.required,
    disabled: props.disabled ?? field.disabled,
    'aria-describedby': props['aria-describedby'] ?? field.describedBy,
    'aria-invalid': (invalid ?? field.invalid) || undefined,
  }
}
