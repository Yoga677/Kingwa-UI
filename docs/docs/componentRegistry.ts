import { avatarDoc } from './components/avatar'
import { badgeDoc } from './components/badge'
import { buttonDoc } from './components/button'
import { buttonGroupDoc } from './components/button-group'
import { iconButtonDoc } from './components/icon-button'
import type { ComponentDoc } from './types'

export const componentRegistry: Record<string, ComponentDoc> = {
  button: buttonDoc,
  'icon-button': iconButtonDoc,
  'button-group': buttonGroupDoc,
  badge: badgeDoc,
  avatar: avatarDoc,
}

export function getComponentDoc(slug: string): ComponentDoc | undefined {
  return componentRegistry[slug]
}
