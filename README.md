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

## Theming from CSS

Pick a theme on any element (`default`, `ocean`, `violet`, `emerald`, `rose`):

```html
<html data-kg-theme="ocean" data-kg-mode="system"></html>
```

Use your own brand colors:

```html
<html data-kg-theme="custom"></html>
```

```css
:root {
  --kg-brand-primary: #9a3412;
  --kg-brand-secondary: #334155;
}
```

Pick dark enough colors for white text, or set `--kg-brand-primary-foreground`.

Browser support: Chrome/Edge 123+, Firefox 120+, Safari 17.5+.

## Pull Request Workflow

This section verifies the feature branch and pull request workflow.
