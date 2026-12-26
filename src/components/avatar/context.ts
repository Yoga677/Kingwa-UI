import { createContext } from 'react'

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export const AvatarGroupContext = createContext<{ size?: AvatarSize }>({})
