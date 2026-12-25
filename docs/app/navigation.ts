import { BookOpen, Component } from 'lucide-react'

export type Appearance = 'light' | 'dark' | 'system'

export type Theme = 'default' | 'ocean' | 'violet' | 'emerald' | 'rose'

export const componentLinks = [
  {
    title: 'Button',
    path: '/components/button',
    description: 'Actions and interactions',
  },
  // {
  //   title: 'Input',
  //   path: '/components/input',
  //   description: 'Text input fields',
  // },
  // {
  //   title: 'Textarea',
  //   path: '/components/textarea',
  //   description: 'Multi-line text input',
  // },
  // {
  //   title: 'Checkbox',
  //   path: '/components/checkbox',
  //   description: 'Selection controls',
  // },
  // {
  //   title: 'RadioGroup',
  //   path: '/components/radio-group',
  //   description: 'Single-selection controls',
  // },
]

export const guideLinks = [
  { title: 'Introduction', path: '/docs/introduction' },
  { title: 'Installation', path: '/docs/installation' },
  { title: 'Theming', path: '/docs/theming' },
]

export const navigation = [
  {
    title: 'Getting started',
    icon: BookOpen,
    items: guideLinks,
  },
  {
    title: 'Components',
    icon: Component,
    items: componentLinks.map(({ title, path }) => ({ title, path })),
  },
]

export const appearanceOptions: { value: Appearance; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
]

export const themeOptions: { value: Theme; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'ocean', label: 'Ocean' },
  { value: 'violet', label: 'Violet' },
  { value: 'emerald', label: 'Emerald' },
  { value: 'rose', label: 'Rose' },
]

export const searchItems = [
  ...guideLinks.map((item) => ({
    ...item,
    group: 'Getting started',
  })),
  ...componentLinks.map(({ title, path }) => ({
    title,
    path,
    group: 'Components',
  })),
]

export type SearchItem = (typeof searchItems)[number]
