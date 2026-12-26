import { BookOpen, Component } from 'lucide-react'

export type Appearance = 'light' | 'dark' | 'system'

export type Theme = 'default' | 'ocean' | 'violet' | 'emerald' | 'rose'

export const componentLinks = [
  {
    title: 'Button',
    path: '/components/button',
    description: 'Actions and interactions',
  },
  {
    title: 'IconButton',
    path: '/components/icon-button',
    description: 'Icon-only actions',
  },
  {
    title: 'ButtonGroup',
    path: '/components/button-group',
    description: 'Grouped actions',
  },
  { title: 'Badge', path: '/components/badge', description: 'Counts and status' },
  { title: 'Avatar', path: '/components/avatar', description: 'People and initials' },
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
