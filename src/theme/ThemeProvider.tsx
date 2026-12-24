import type { ComponentPropsWithRef, CSSProperties } from 'react'
import type { Theme, ThemeMode } from './types.js'

export type ThemeProviderProps = ComponentPropsWithRef<'div'> & {
  theme?: Theme
  mode?: ThemeMode
  /** Base color overrides. Hover, active and soft are derived. */
  colors?: {
    primary?: string
    onPrimary?: string
    secondary?: string
    onSecondary?: string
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
    '--kg-color-primary': colors?.primary,
    '--kg-color-on-primary': colors?.onPrimary,
    '--kg-color-secondary': colors?.secondary,
    '--kg-color-on-secondary': colors?.onSecondary,
  } as CSSProperties

  return (
    <div
      data-kg-theme={theme}
      data-kg-mode={mode}
      style={{ ...overrides, ...style }}
      {...props}
    />
  )
}
