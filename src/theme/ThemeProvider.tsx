import type { ComponentPropsWithRef, CSSProperties } from 'react'
import type { Theme, ThemeMode } from './types.js'

export type ThemeProviderProps = ComponentPropsWithRef<'div'> & {
  theme?: Theme
  mode?: ThemeMode
  /** Brand colors. Setting primary or secondary switches to the generated custom palette. */
  colors?: {
    primary?: string
    primaryForeground?: string
    secondary?: string
    secondaryForeground?: string
  }
}

export function ThemeProvider({
  theme = 'default',
  mode = 'light',
  colors,
  style,
  ...props
}: ThemeProviderProps) {
  const overrides = {
    '--kg-brand-primary': colors?.primary,
    '--kg-brand-primary-foreground': colors?.primaryForeground,
    '--kg-brand-secondary': colors?.secondary,
    '--kg-brand-secondary-foreground': colors?.secondaryForeground,
  } as CSSProperties

  return (
    <div
      data-kg-theme={colors?.primary || colors?.secondary ? 'custom' : theme}
      data-kg-mode={mode}
      style={{ ...overrides, ...style }}
      {...props}
    />
  )
}
