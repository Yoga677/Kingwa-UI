import type { ReactNode } from 'react'

interface ComponentPreviewProps {
  children: ReactNode
}

export function ComponentPreview({ children }: ComponentPreviewProps) {
  return <div className="docs-component-preview">{children}</div>
}
