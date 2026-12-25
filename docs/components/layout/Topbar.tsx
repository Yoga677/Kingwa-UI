import {
  Command,
  Layers,
  Menu,
  Palette,
  PencilSparkles,
  Search,
  Sun,
  X,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'

import {
  appearanceOptions,
  themeOptions,
  type Appearance,
  type Theme,
} from '../../app/navigation'

import { ThemeEditor } from '../theme/ThemeEditor'

interface TopbarProps {
  appearance: Appearance
  theme: Theme
  sidebarOpen: boolean
  onAppearanceChange: (value: Appearance) => void
  onThemeChange: (value: Theme) => void
  onOpenSearch: () => void
  onToggleSidebar: () => void
}

export function Topbar({
  appearance,
  theme,
  sidebarOpen,
  onAppearanceChange,
  onThemeChange,
  onOpenSearch,
  onToggleSidebar,
}: TopbarProps) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="icon-button mobile-menu"
          aria-label="Toggle navigation"
          aria-expanded={sidebarOpen}
          onClick={onToggleSidebar}
        >
          {sidebarOpen ? <X size={19} /> : <Menu size={19} />}
        </button>

        <NavLink to="/" className="brand">
          <span className="brand-mark">
            <Layers size={19} />
          </span>
          <span>Workspace UI</span>
          <span className="brand-version">Docs</span>
        </NavLink>
      </div>

      <div className="topbar-actions">
        <button className="search-trigger" onClick={onOpenSearch}>
          <Search size={16} />
          <span>Search documentation...</span>
          <kbd>
            <Command size={11} /> K
          </kbd>
        </button>

        <label className="select-control" aria-label="Appearance mode">
          <Sun size={15} />
          <select
            value={appearance}
            onChange={(event) => onAppearanceChange(event.target.value as Appearance)}
          >
            {appearanceOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="select-control theme-select" aria-label="Color theme">
          <Palette size={15} />
          <select
            value={theme}
            onChange={(event) => onThemeChange(event.target.value as Theme)}
          >
            {themeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <ThemeEditor theme={theme} onThemeChange={onThemeChange}>
          <PencilSparkles size={15} />
          Edit theme
        </ThemeEditor>
      </div>
    </header>
  )
}
