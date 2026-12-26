import { formFieldDoc } from './components/form-field'
import { inputDoc } from './components/input'
import { textareaDoc } from './components/textarea'
import { checkboxDoc } from './components/checkbox'
import { radioGroupDoc } from './components/radio-group'
import { switchDoc } from './components/switch'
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
  'form-field': formFieldDoc,
  input: inputDoc,
  textarea: textareaDoc,
  checkbox: checkboxDoc,
  'radio-group': radioGroupDoc,
  switch: switchDoc,
}

export function getComponentDoc(slug: string): ComponentDoc | undefined {
  return componentRegistry[slug]
}
