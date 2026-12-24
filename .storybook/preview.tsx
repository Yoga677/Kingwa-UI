import type { Preview } from '@storybook/react-vite'
import { themeOptions } from '../src/theme/themeOptions.js'
import { ThemeProvider } from '../src/theme/ThemeProvider.js'
import type { ThemeMode } from '../src/theme/types.js'
import '../src/styles/index.css'

const preview: Preview = {
  globalTypes: {
    theme: {
      toolbar: {
        title: 'Theme',
        items: themeOptions.map(({ value, label }) => ({ value, title: label })),
        dynamicTitle: true,
      },
    },
    mode: {
      toolbar: { title: 'Mode', items: ['light', 'dark', 'system'], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: 'default', mode: 'light' },
  decorators: [
    (Story, context) => (
      <ThemeProvider
        theme={context.globals.theme as string}
        mode={context.globals.mode as ThemeMode}
        style={{
          background: 'var(--kg-color-background)',
          color: 'var(--kg-color-text-primary)',
          padding: '1rem',
        }}
      >
        <Story />
      </ThemeProvider>
    ),
  ],
}

export default preview
