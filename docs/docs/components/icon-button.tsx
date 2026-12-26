import { Star } from 'lucide-react'
import { IconButton } from 'kigwa-ui'

import { example } from '../makeExample'
import type { ComponentDoc } from '../types'
import { row } from './row'

export const iconButtonDoc: ComponentDoc = {
  slug: 'icon-button',
  title: 'IconButton',
  description: 'A button that shows only an icon.',
  importStatement: "import { IconButton } from 'kigwa-ui';",
  examples: [
    example(
      'Variants',
      '<IconButton aria-label="Star" icon={<Star size={18} />} variant="primary" />\n<IconButton aria-label="Star" icon={<Star size={18} />} variant="secondary" />\n<IconButton aria-label="Star" icon={<Star size={18} />} variant="outline" />\n<IconButton aria-label="Star" icon={<Star size={18} />} variant="ghost" />\n<IconButton aria-label="Star" icon={<Star size={18} />} variant="soft" />\n<IconButton aria-label="Star" icon={<Star size={18} />} variant="danger" />',
      () =>
        row(
          <IconButton aria-label="Star" icon={<Star size={18} />} variant="primary" />,
          <IconButton aria-label="Star" icon={<Star size={18} />} variant="secondary" />,
          <IconButton aria-label="Star" icon={<Star size={18} />} variant="outline" />,
          <IconButton aria-label="Star" icon={<Star size={18} />} variant="ghost" />,
          <IconButton aria-label="Star" icon={<Star size={18} />} variant="soft" />,
          <IconButton aria-label="Star" icon={<Star size={18} />} variant="danger" />,
        ),
      [
        example(
          'Primary',
          '<IconButton aria-label="Star" icon={<Star size={18} />} variant="primary" />',
          () => (
            <IconButton aria-label="Star" icon={<Star size={18} />} variant="primary" />
          ),
        ),
        example(
          'Secondary',
          '<IconButton aria-label="Star" icon={<Star size={18} />} variant="secondary" />',
          () => (
            <IconButton aria-label="Star" icon={<Star size={18} />} variant="secondary" />
          ),
        ),
        example(
          'Outline',
          '<IconButton aria-label="Star" icon={<Star size={18} />} variant="outline" />',
          () => (
            <IconButton aria-label="Star" icon={<Star size={18} />} variant="outline" />
          ),
        ),
        example(
          'Ghost',
          '<IconButton aria-label="Star" icon={<Star size={18} />} variant="ghost" />',
          () => (
            <IconButton aria-label="Star" icon={<Star size={18} />} variant="ghost" />
          ),
        ),
        example(
          'Soft',
          '<IconButton aria-label="Star" icon={<Star size={18} />} variant="soft" />',
          () => <IconButton aria-label="Star" icon={<Star size={18} />} variant="soft" />,
        ),
        example(
          'Danger',
          '<IconButton aria-label="Star" icon={<Star size={18} />} variant="danger" />',
          () => (
            <IconButton aria-label="Star" icon={<Star size={18} />} variant="danger" />
          ),
        ),
      ],
    ),
    example(
      'Sizes',
      '<IconButton aria-label="Star" icon={<Star size={18} />} size="xs" variant="outline" />\n<IconButton aria-label="Star" icon={<Star size={18} />} size="sm" variant="outline" />\n<IconButton aria-label="Star" icon={<Star size={18} />} size="md" variant="outline" />\n<IconButton aria-label="Star" icon={<Star size={18} />} size="lg" variant="outline" />',
      () =>
        row(
          <IconButton
            aria-label="Star"
            icon={<Star size={18} />}
            size="xs"
            variant="outline"
          />,
          <IconButton
            aria-label="Star"
            icon={<Star size={18} />}
            size="sm"
            variant="outline"
          />,
          <IconButton
            aria-label="Star"
            icon={<Star size={18} />}
            size="md"
            variant="outline"
          />,
          <IconButton
            aria-label="Star"
            icon={<Star size={18} />}
            size="lg"
            variant="outline"
          />,
        ),
      [
        example(
          'XS',
          '<IconButton aria-label="Star" icon={<Star size={18} />} size="xs" variant="outline" />',
          () => (
            <IconButton
              aria-label="Star"
              icon={<Star size={18} />}
              size="xs"
              variant="outline"
            />
          ),
        ),
        example(
          'SM',
          '<IconButton aria-label="Star" icon={<Star size={18} />} size="sm" variant="outline" />',
          () => (
            <IconButton
              aria-label="Star"
              icon={<Star size={18} />}
              size="sm"
              variant="outline"
            />
          ),
        ),
        example(
          'MD',
          '<IconButton aria-label="Star" icon={<Star size={18} />} size="md" variant="outline" />',
          () => (
            <IconButton
              aria-label="Star"
              icon={<Star size={18} />}
              size="md"
              variant="outline"
            />
          ),
        ),
        example(
          'LG',
          '<IconButton aria-label="Star" icon={<Star size={18} />} size="lg" variant="outline" />',
          () => (
            <IconButton
              aria-label="Star"
              icon={<Star size={18} />}
              size="lg"
              variant="outline"
            />
          ),
        ),
      ],
    ),
    example(
      'States',
      '<IconButton aria-label="Star" icon={<Star size={18} />} circle variant="primary" />\n<IconButton aria-label="Star" icon={<Star size={18} />} loading variant="outline" />\n<IconButton aria-label="Star" icon={<Star size={18} />} disabled variant="outline" />\n<IconButton aria-label="Star" icon={<Star size={18} />} toggleable variant="outline" />',
      () =>
        row(
          <IconButton
            aria-label="Star"
            icon={<Star size={18} />}
            circle
            variant="primary"
          />,
          <IconButton
            aria-label="Star"
            icon={<Star size={18} />}
            loading
            variant="outline"
          />,
          <IconButton
            aria-label="Star"
            icon={<Star size={18} />}
            disabled
            variant="outline"
          />,
          <IconButton
            aria-label="Star"
            icon={<Star size={18} />}
            toggleable
            variant="outline"
          />,
        ),
      [
        example(
          'Circle',
          '<IconButton aria-label="Star" icon={<Star size={18} />} circle variant="primary" />',
          () => (
            <IconButton
              aria-label="Star"
              icon={<Star size={18} />}
              circle
              variant="primary"
            />
          ),
        ),
        example(
          'Loading',
          '<IconButton aria-label="Star" icon={<Star size={18} />} loading variant="outline" />',
          () => (
            <IconButton
              aria-label="Star"
              icon={<Star size={18} />}
              loading
              variant="outline"
            />
          ),
        ),
        example(
          'Disabled',
          '<IconButton aria-label="Star" icon={<Star size={18} />} disabled variant="outline" />',
          () => (
            <IconButton
              aria-label="Star"
              icon={<Star size={18} />}
              disabled
              variant="outline"
            />
          ),
        ),
        example(
          'Toggle',
          '<IconButton aria-label="Star" icon={<Star size={18} />} toggleable variant="outline" />',
          () => (
            <IconButton
              aria-label="Star"
              icon={<Star size={18} />}
              toggleable
              variant="outline"
            />
          ),
        ),
      ],
    ),
  ],
  props: [
    { name: 'aria-label', type: 'string', description: 'Required accessible name.' },
    { name: 'icon', type: 'ReactNode', description: 'Icon to show; children also work.' },
    {
      name: 'variant',
      type: 'Button variant',
      defaultValue: "'ghost'",
      description: 'Visual style.',
    },
    {
      name: 'size',
      type: "'xs' | 'sm' | 'md' | 'lg'",
      defaultValue: "'md'",
      description: 'Size.',
    },
    {
      name: 'circle',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Round shape.',
    },
    {
      name: 'edge',
      type: "'start' | 'end' | false",
      defaultValue: 'false',
      description: 'Align with a container edge.',
    },
    {
      name: 'loading',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Spinner; disables clicks.',
    },
    { name: 'loadingIndicator', type: 'ReactNode', description: 'Custom spinner.' },
    {
      name: 'toggleable',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Toggle on click.',
    },
    { name: 'active', type: 'boolean', description: 'Controlled pressed state.' },
    {
      name: 'defaultActive',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Initial pressed state.',
    },
    { name: 'onToggle', type: '(active, event) => void', description: 'Runs on toggle.' },
  ],
  accessibility: ['aria-label is required.', 'Toggle buttons set aria-pressed.'],
  usageNotes: ['Use familiar icons.'],
}
