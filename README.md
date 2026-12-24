# kigwa-ui

Lightweight, themeable React components.

## Development

```bash
pnpm install
pnpm dev               # Storybook on http://localhost:6006
pnpm lint && pnpm typecheck && pnpm build
```

## Usage

```tsx
import { Button, ThemeProvider } from 'kigwa-ui'
import 'kigwa-ui/styles.css'

export function App() {
  return (
    <ThemeProvider theme="ocean" mode="dark">
      <Button>Save changes</Button>
    </ThemeProvider>
  )
}
```

With Tailwind v4, declare the layer order first in your CSS:

```css
@layer theme, base, kigwa, components, utilities;
@import 'tailwindcss';
```

Browser support: Chrome/Edge 123+, Firefox 120+, Safari 17.5+.
