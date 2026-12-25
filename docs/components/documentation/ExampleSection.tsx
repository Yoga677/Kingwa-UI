import { useState } from 'react'
import type { ComponentExample } from '../../docs/types'
import './example-section.css'

type View = 'preview' | 'code'

export function ExampleSection({ example }: { example: ComponentExample }) {
  const [view, setView] = useState<View>('preview')
  const [status, setStatus] = useState('Copy code')

  async function copy() {
    try {
      await navigator.clipboard.writeText(example.code)
      setStatus('Copied')
    } catch {
      setStatus('Copy failed')
    }
    window.setTimeout(() => setStatus('Copy code'), 1500)
  }

  return (
    <section className="ex">
      <div className="ex-heading">
        <h3>{example.title}</h3>
        {example.description && <p>{example.description}</p>}
      </div>

      <div className="ex-card">
        <div className="ex-toolbar">
          <div className="ex-tabs">
            {(['preview', 'code'] as const).map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={view === name}
                onClick={() => setView(name)}
              >
                {name === 'preview' ? 'Preview' : 'Code'}
              </button>
            ))}
          </div>
          <button type="button" className="ex-copy" onClick={copy}>
            {status}
          </button>
        </div>

        {view === 'preview' ? (
          <div className="ex-preview">{example.render()}</div>
        ) : (
          <pre className="ex-code">
            <code>{example.code}</code>
          </pre>
        )}
      </div>
    </section>
  )
}
