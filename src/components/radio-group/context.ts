import { createContext } from 'react'
import type { ChoiceProps } from '../checkbox/Choice.js'

export const RadioGroupContext = createContext<{
  name?: string
  value?: string
  invalid?: boolean
  size?: ChoiceProps['size']
  color?: ChoiceProps['color']
  select?: (value: string) => void
}>({})
