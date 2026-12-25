import { useState } from 'react'

interface CodeBlockProps {
  code: string
  language?: string
}

export function CodeBlock({ code, language = 'tsx' }: CodeBlockProps) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle')

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    }
  }

  return (
    <div className="docs-code-block">
      <div className="docs-code-header">
        <span>{language}</span>

        <button
          type="button"
          className="docs-code-copy"
          onClick={handleCopy}
          aria-label="Copy code"
        >
          {copyStatus === 'copied'
            ? 'Copied'
            : copyStatus === 'error'
              ? 'Copy failed'
              : 'Copy'}
        </button>
      </div>

      <pre>
        <code>{code}</code>
      </pre>
    </div>
  )
}
