import { Button } from 'kigwa-ui'

import type { ComponentDoc } from '../types'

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
      code: `<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="soft">Soft</Button>
<Button variant="danger">Danger</Button>
<Button variant="link">Link</Button>`,
      render: () => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="soft">Soft</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="link">Link</Button>
        </div>
      ),
    },
    {
      title: 'Sizes',
      description: 'Four sizes are available for different interface contexts.',
      code: `<Button size="xs">Extra Small</Button>
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>`,
      render: () => (
        <div
          style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}
        >
          <Button size="xs">Extra Small</Button>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      ),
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
    {
      name: 'children',
      type: 'ReactNode',
      description: 'Content displayed inside the button.',
    },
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
