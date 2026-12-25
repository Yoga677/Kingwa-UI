import { Button, themeOptions, type BuiltInTheme } from 'kigwa-ui'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  empty,
  presets,
  roles,
  toCss,
  toVariables,
  type PresetKey,
  type Role,
  type Settings,
} from './themeTokens'
import './theme-editor.css'

const KEY = 'kigwa-docs-theme-edit'

function load(): Settings {
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }
  } catch {
    return empty
  }
}

interface ThemeEditorProps {
  theme: BuiltInTheme
  onThemeChange: (theme: BuiltInTheme) => void
  children: ReactNode
}

export function ThemeEditor({ theme, onThemeChange, children }: ThemeEditorProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [settings, setSettings] = useState(load)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const { style } = document.documentElement
    const vars = toVariables(settings)
    Object.entries(vars).forEach(([k, v]) => style.setProperty(k, v))
    try {
      localStorage.setItem(KEY, JSON.stringify(settings))
    } catch {
      // Storage can be blocked; editing still works.
    }
    return () => Object.keys(vars).forEach((k) => style.removeProperty(k))
  }, [settings])

  function setColor(role: Role, color?: string) {
    setSettings((s) => {
      const colors = { ...s.colors, [role]: color }
      if (!color) delete colors[role]
      return { ...s, colors }
    })
  }

  function pickTheme(value: BuiltInTheme) {
    onThemeChange(value)
    setColor('primary')
    setColor('secondary')
  }

  async function copy() {
    await navigator.clipboard.writeText(toCss(settings))
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1500)
  }

  return (
    <>
      <button
        type="button"
        className="select-control theme-trigger"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        {children}
      </button>

      {/* Native dialog: Escape, focus trapping and the backdrop come built in. */}
      <dialog
        ref={dialog}
        className="theme-editor"
        aria-label="Theme editor"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        <div className="te-panel">
          <header className="te-header">
            <div>
              <h2>Edit theme</h2>
              <p>Changes apply to the whole site.</p>
            </div>
            <Button variant="ghost" size="sm" onClick={() => dialog.current?.close()}>
              Close
            </Button>
          </header>

          <div className="te-body">
            <fieldset>
              <legend>Theme</legend>
              <div className="te-themes">
                {themeOptions.map(({ value, label }) => (
                  <button
                    key={value}
                    type="button"
                    className="te-theme"
                    data-kg-theme={value}
                    aria-pressed={
                      theme === value &&
                      !settings.colors.primary &&
                      !settings.colors.secondary
                    }
                    onClick={() => pickTheme(value)}
                  >
                    <span className="te-dots">
                      <i />
                      <i />
                    </span>
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>Colors</legend>
              {roles.map((role) => (
                <div className="te-color" key={role}>
                  <input
                    id={`te-${role}`}
                    type="color"
                    style={{
                      background: settings.colors[role] ?? `var(--kg-color-${role})`,
                    }}
                    value={settings.colors[role] ?? '#2563eb'}
                    onChange={(e) => setColor(role, e.target.value)}
                  />
                  <label htmlFor={`te-${role}`}>
                    {role}
                    <small>{settings.colors[role] ?? 'Theme default'}</small>
                  </label>
                  {settings.colors[role] && (
                    <Button variant="link" size="xs" onClick={() => setColor(role)}>
                      Undo
                    </Button>
                  )}
                </div>
              ))}
            </fieldset>

            {(Object.keys(presets) as PresetKey[]).map((key) => (
              <fieldset key={key}>
                <legend>{key}</legend>
                <div className="te-segments">
                  {Object.keys(presets[key]).map((option) => (
                    <label key={option}>
                      <input
                        type="radio"
                        name={`te-${key}`}
                        checked={(settings.choices[key] ?? 'default') === option}
                        onChange={() =>
                          setSettings((s) => ({
                            ...s,
                            choices: { ...s.choices, [key]: option },
                          }))
                        }
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}

            <fieldset>
              <legend>Preview</legend>
              <div className="te-preview">
                <Button>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="soft">Soft</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="danger">Danger</Button>
              </div>
            </fieldset>
          </div>

          <footer className="te-footer">
            <Button variant="outline" onClick={() => setSettings(empty)}>
              Reset all
            </Button>
            <Button onClick={copy}>{copied ? 'Copied' : 'Copy CSS'}</Button>
          </footer>
        </div>
      </dialog>
    </>
  )
}
