export type BuiltInTheme = 'default' | 'ocean' | 'violet' | 'emerald' | 'rose'
/** Built-in names autocomplete; custom theme names are also allowed. */
export type Theme = BuiltInTheme | (string & {})
export type ThemeMode = 'light' | 'dark' | 'system'
