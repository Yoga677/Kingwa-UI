import type { ReactNode } from 'react'

export interface ComponentExample {
  /** Sub-examples, shown nested under this one in "On this page". */
  children?: ComponentExample[]
  title: string
  description?: string
  code: string
  render: () => ReactNode
}

export interface ComponentPropDoc {
  name: string
  type: string
  required?: boolean
  defaultValue?: string
  description: string
}

export interface ComponentDoc {
  slug: string
  title: string
  description: string
  importStatement: string
  examples: ComponentExample[]
  props: ComponentPropDoc[]
  accessibility: string[]
  usageNotes: string[]
}
