import { useEffect, useState } from 'react'
import { Route, Routes, useNavigate } from 'react-router-dom'

import {
  appearanceOptions,
  themeOptions,
  type Appearance,
  type Theme,
} from './navigation'

import { SearchDialog } from '../components/layout/SearchDialog'
import { Sidebar } from '../components/layout/Sidebar'
import { Topbar } from '../components/layout/Topbar'

import { ComponentPage } from '../pages/components/ComponentPage'
import { ComponentsPage } from '../pages/components/ComponentsPage'
import { GuidePage } from '../pages/guides/GuidePage'
import { HomePage } from '../pages/home/HomePage'

function getStoredValue<T extends string>(
  key: string,
  allowed: readonly T[],
  fallback: T,
): T {
  const stored = localStorage.getItem(key)

  return allowed.includes(stored as T) ? (stored as T) : fallback
}

function App() {
  const [appearance, setAppearance] = useState<Appearance>(() =>
    getStoredValue(
      'docs-appearance',
      appearanceOptions.map((option) => option.value),
      'light',
    ),
  )

  const [theme, setTheme] = useState<Theme>(() =>
    getStoredValue(
      'docs-theme',
      themeOptions.map((option) => option.value),
      'default',
    ),
  )

  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  const navigate = useNavigate()

  useEffect(() => {
    const root = document.documentElement

    root.dataset['kgMode'] = appearance
    root.dataset['kgTheme'] = theme

    localStorage.setItem('docs-appearance', appearance)
    localStorage.setItem('docs-theme', theme)
  }, [appearance, theme])

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen(true)
      }

      if (event.key === 'Escape') {
        setSearchOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  function openPage(path: string) {
    navigate(path)
    setSearchOpen(false)
    setSidebarOpen(false)
  }

  return (
    <div className="docs-app">
      <Topbar
        appearance={appearance}
        theme={theme}
        sidebarOpen={sidebarOpen}
        onAppearanceChange={setAppearance}
        onThemeChange={setTheme}
        onOpenSearch={() => setSearchOpen(true)}
        onToggleSidebar={() => setSidebarOpen((open) => !open)}
      />

      {sidebarOpen && (
        <button
          className="sidebar-backdrop"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="docs-layout">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage onNavigate={openPage} />} />

            <Route path="/docs/:slug" element={<GuidePage />} />

            <Route
              path="/components"
              element={<ComponentsPage onNavigate={openPage} />}
            />

            <Route path="/components/:slug" element={<ComponentPage />} />

            <Route path="*" element={<HomePage onNavigate={openPage} />} />
          </Routes>
        </main>
      </div>

      {searchOpen && (
        <SearchDialog onClose={() => setSearchOpen(false)} onNavigate={openPage} />
      )}
    </div>
  )
}

export default App
