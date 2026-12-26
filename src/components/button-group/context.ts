import { createContext } from 'react'
import type { ButtonProps } from '../button/Button.types.js'

export const ButtonGroupContext = createContext<
  Pick<ButtonProps, 'variant' | 'size' | 'disabled'>
>({})
