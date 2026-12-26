import type { ReactNode } from 'react'

export const row = (...items: ReactNode[]) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 24 }}>
    {items.map((item, index) => (
      <span key={index}>{item}</span>
    ))}
  </div>
)
