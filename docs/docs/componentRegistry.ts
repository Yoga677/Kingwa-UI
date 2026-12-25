//  import { buttonDoc } from './components/button'

// import type { ComponentDoc } from './types'

// export const componentRegistry: Record<string, ComponentDoc> = {
//    button: buttonDoc,
// }
// export function getComponentDoc(slug: string): ComponentDoc | undefined {
//   return componentRegistry[slug]
// }

import { buttonDoc } from './components/button'
import type { ComponentDoc } from './types'

export const componentRegistry: Record<string, ComponentDoc> = {
  button: buttonDoc,
}

export function getComponentDoc(slug: string): ComponentDoc | undefined {
  return componentRegistry[slug]
}
