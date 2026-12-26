import { Button, type ButtonProps } from 'kigwa-ui'

import type { ComponentDoc, ComponentExample } from '../types'

const row = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 } as const

const variants = [
  ['primary', 'Primary', 'The most important action on a screen.'],
  ['secondary', 'Secondary', 'An alternative action with a solid fill.'],
  ['outline', 'Outline', 'A lower-emphasis action with a border.'],
  ['ghost', 'Ghost', 'A minimal action for toolbars and menus.'],
  ['soft', 'Soft', 'A tinted background with medium emphasis.'],
  ['danger', 'Danger', 'A destructive action such as delete.'],
  ['link', 'Link', 'Looks like a link, behaves like a button.'],
] as const

const sizes = [
  ['xs', 'Extra Small'],
  ['sm', 'Small'],
  ['md', 'Medium'],
  ['lg', 'Large'],
] as const

function example(
  title: string,
  props: ButtonProps,
  attributes: string,
  description?: string,
): ComponentExample {
  return {
    title,
    description,
    code: `<Button ${attributes}>${title}</Button>`,
    render: () => <Button {...props}>{title}</Button>,
  }
}

export const buttonDoc: ComponentDoc = {
  slug: 'button',
  title: 'Button',
  description:
    'Buttons allow users to perform actions and make choices with a single click.',
  importStatement: "import { Button } from 'kigwa-ui';",

  examples: [
    {
      title: 'Variants',
      description: 'Choose from seven visual styles to communicate different actions.',
      code: variants
        .map(([v, label]) => `<Button variant="${v}">${label}</Button>`)
        .join('\n'),
      render: () => (
        <div style={row}>
          {variants.map(([v, label]) => (
            <Button key={v} variant={v}>
              {label}
            </Button>
          ))}
        </div>
      ),
      children: variants.map(([v, label, text]) =>
        example(label, { variant: v }, `variant="${v}"`, text),
      ),
    },
    {
      title: 'Sizes',
      description: 'Four sizes are available for different interface contexts.',
      code: sizes.map(([s, label]) => `<Button size="${s}">${label}</Button>`).join('\n'),
      render: () => (
        <div style={row}>
          {sizes.map(([s, label]) => (
            <Button key={s} size={s}>
              {label}
            </Button>
          ))}
        </div>
      ),
      children: sizes.map(([s, label]) => example(label, { size: s }, `size="${s}"`)),
    },
    {
      title: 'Disabled',
      description: 'Use the native disabled attribute to prevent interaction.',
      code: `<Button disabled>Disabled</Button>`,
      render: () => <Button disabled>Disabled</Button>,
    },
    {
      title: 'Full Width',
      description: 'Stretch the button to fill its available container width.',
      code: `<Button fullWidth>Full Width Button</Button>`,
      render: () => <Button fullWidth>Full Width Button</Button>,
    },
  ],

  props: [
    {
      name: 'variant',
      type: "'primary' | 'secondary' | 'outline' | 'ghost' | 'soft' | 'danger' | 'link'",
      defaultValue: "'primary'",
      description: 'Controls the visual style of the button.',
    },
    {
      name: 'size',
      type: "'xs' | 'sm' | 'md' | 'lg'",
      defaultValue: "'md'",
      description: 'Controls the height, padding and text size.',
    },
    {
      name: 'fullWidth',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Makes the button stretch to the full width of its container.',
    },
    {
      name: 'type',
      type: "'button' | 'submit' | 'reset'",
      defaultValue: "'button'",
      description: 'Native HTML button type.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Prevents the button from being interacted with.',
    },
    {
      name: 'className',
      type: 'string',
      description: 'Adds custom CSS classes to the button.',
    },
    { name: 'children', type: 'ReactNode', description: 'Content inside the button.' },
  ],

  accessibility: [
    'Uses the native HTML button element.',
    'Supports native keyboard interaction.',
    'Provides a visible focus indicator through :focus-visible.',
    'Supports the native disabled attribute.',
    'Use descriptive button text so its purpose is clear.',
  ],

  usageNotes: [
    'Use primary buttons for the most important action.',
    'Use secondary or outline buttons for alternative actions.',
    'Use danger buttons for destructive actions.',
    'Use disabled when an action is temporarily unavailable.',
    'Prefer the native button type attribute for form behavior.',
  ],
}
