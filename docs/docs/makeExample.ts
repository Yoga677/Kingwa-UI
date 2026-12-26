import type { ReactNode } from 'react'

import type { ComponentExample } from './types'

export const example = (
  title: string,
  code: string,
  render: () => ReactNode,
  children?: ComponentExample[],
): ComponentExample => ({ title, code, render, children })
