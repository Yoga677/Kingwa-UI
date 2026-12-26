import { Textarea } from 'kigwa-ui'

import { example } from '../makeExample'
import type { ComponentDoc } from '../types'
import { row } from './row'

export const textareaDoc: ComponentDoc = {
  slug: 'textarea',
  title: 'Textarea',
  description: 'A multi-line text field.',
  importStatement: "import { Textarea } from 'kigwa-ui';",
  examples: [
    example(
      'Variants',
      '<Textarea aria-label="Message" placeholder="Write a message" variant="outline" />\n<Textarea aria-label="Message" placeholder="Write a message" variant="filled" />\n<Textarea aria-label="Message" placeholder="Write a message" variant="underline" />',
      () =>
        row(
          <Textarea
            aria-label="Message"
            placeholder="Write a message"
            variant="outline"
          />,
          <Textarea
            aria-label="Message"
            placeholder="Write a message"
            variant="filled"
          />,
          <Textarea
            aria-label="Message"
            placeholder="Write a message"
            variant="underline"
          />,
        ),
      [
        example(
          'Outline',
          '<Textarea aria-label="Message" placeholder="Write a message" variant="outline" />',
          () => (
            <Textarea
              aria-label="Message"
              placeholder="Write a message"
              variant="outline"
            />
          ),
        ),
        example(
          'Filled',
          '<Textarea aria-label="Message" placeholder="Write a message" variant="filled" />',
          () => (
            <Textarea
              aria-label="Message"
              placeholder="Write a message"
              variant="filled"
            />
          ),
        ),
        example(
          'Underline',
          '<Textarea aria-label="Message" placeholder="Write a message" variant="underline" />',
          () => (
            <Textarea
              aria-label="Message"
              placeholder="Write a message"
              variant="underline"
            />
          ),
        ),
      ],
    ),
    example(
      'Resize',
      '<Textarea aria-label="Message" placeholder="Write a message" resize="none" />\n<Textarea aria-label="Message" placeholder="Write a message" resize="vertical" />\n<Textarea aria-label="Message" placeholder="Write a message" autoResize />',
      () =>
        row(
          <Textarea aria-label="Message" placeholder="Write a message" resize="none" />,
          <Textarea
            aria-label="Message"
            placeholder="Write a message"
            resize="vertical"
          />,
          <Textarea aria-label="Message" placeholder="Write a message" autoResize />,
        ),
      [
        example(
          'None',
          '<Textarea aria-label="Message" placeholder="Write a message" resize="none" />',
          () => (
            <Textarea aria-label="Message" placeholder="Write a message" resize="none" />
          ),
        ),
        example(
          'Vertical',
          '<Textarea aria-label="Message" placeholder="Write a message" resize="vertical" />',
          () => (
            <Textarea
              aria-label="Message"
              placeholder="Write a message"
              resize="vertical"
            />
          ),
        ),
        example(
          'Auto',
          '<Textarea aria-label="Message" placeholder="Write a message" autoResize />',
          () => (
            <Textarea aria-label="Message" placeholder="Write a message" autoResize />
          ),
        ),
      ],
    ),
    example(
      'Character count',
      '<Textarea aria-label="Message" placeholder="Write a message" showCount maxLength={100} />',
      () => (
        <Textarea
          aria-label="Message"
          placeholder="Write a message"
          showCount
          maxLength={100}
        />
      ),
    ),
    example(
      'States',
      '<Textarea aria-label="Message" placeholder="Write a message" invalid />\n<Textarea aria-label="Message" placeholder="Write a message" disabled />',
      () =>
        row(
          <Textarea aria-label="Message" placeholder="Write a message" invalid />,
          <Textarea aria-label="Message" placeholder="Write a message" disabled />,
        ),
      [
        example(
          'Invalid',
          '<Textarea aria-label="Message" placeholder="Write a message" invalid />',
          () => <Textarea aria-label="Message" placeholder="Write a message" invalid />,
        ),
        example(
          'Disabled',
          '<Textarea aria-label="Message" placeholder="Write a message" disabled />',
          () => <Textarea aria-label="Message" placeholder="Write a message" disabled />,
        ),
      ],
    ),
  ],
  props: [
    {
      name: 'variant',
      type: "'outline' | 'filled' | 'underline'",
      defaultValue: "'outline'",
      description: 'Visual style.',
    },
    {
      name: 'invalid',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Error styling.',
    },
    {
      name: 'fullWidth',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Fill the container.',
    },
    {
      name: 'resize',
      type: "'none' | 'vertical' | 'both'",
      defaultValue: "'vertical'",
      description: 'Manual resizing.',
    },
    {
      name: 'autoResize',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Grow with content.',
    },
    {
      name: 'showCount',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Character counter.',
    },
    { name: 'rows', type: 'number', defaultValue: '3', description: 'Visible lines.' },
  ],
  accessibility: ['Give every textarea a label.'],
  usageNotes: ['Use maxLength with showCount for limits.'],
}
