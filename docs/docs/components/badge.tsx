import { Badge, Button } from 'kigwa-ui'

import { example } from '../makeExample'
import type { ComponentDoc } from '../types'
import { row } from './row'

export const badgeDoc: ComponentDoc = {
  slug: 'badge',
  title: 'Badge',
  description: 'A small count, status dot or label, alone or on another element.',
  importStatement: "import { Badge, Button } from 'kigwa-ui';",
  examples: [
    example(
      'Variants',
      '<Badge content={4}><Button variant="outline">Inbox</Button></Badge>\n<Badge variant="dot"><Button variant="outline">Inbox</Button></Badge>',
      () =>
        row(
          <Badge content={4}>
            <Button variant="outline">Inbox</Button>
          </Badge>,
          <Badge variant="dot">
            <Button variant="outline">Inbox</Button>
          </Badge>,
        ),
      [
        example(
          'Standard',
          '<Badge content={4}><Button variant="outline">Inbox</Button></Badge>',
          () => (
            <Badge content={4}>
              <Button variant="outline">Inbox</Button>
            </Badge>
          ),
        ),
        example(
          'Dot',
          '<Badge variant="dot"><Button variant="outline">Inbox</Button></Badge>',
          () => (
            <Badge variant="dot">
              <Button variant="outline">Inbox</Button>
            </Badge>
          ),
        ),
      ],
    ),
    example(
      'Appearance',
      '<Badge appearance="solid" content="Solid" />\n<Badge appearance="soft" content="Soft" />\n<Badge appearance="outline" content="Outline" />',
      () =>
        row(
          <Badge appearance="solid" content="Solid" />,
          <Badge appearance="soft" content="Soft" />,
          <Badge appearance="outline" content="Outline" />,
        ),
      [
        example('Solid', '<Badge appearance="solid" content="Solid" />', () => (
          <Badge appearance="solid" content="Solid" />
        )),
        example('Soft', '<Badge appearance="soft" content="Soft" />', () => (
          <Badge appearance="soft" content="Soft" />
        )),
        example('Outline', '<Badge appearance="outline" content="Outline" />', () => (
          <Badge appearance="outline" content="Outline" />
        )),
      ],
    ),
    example(
      'Colors',
      '<Badge color="primary" content="Primary" />\n<Badge color="secondary" content="Secondary" />\n<Badge color="success" content="Success" />\n<Badge color="warning" content="Warning" />\n<Badge color="danger" content="Danger" />\n<Badge color="info" content="Info" />\n<Badge color="neutral" content="Neutral" />',
      () =>
        row(
          <Badge color="primary" content="Primary" />,
          <Badge color="secondary" content="Secondary" />,
          <Badge color="success" content="Success" />,
          <Badge color="warning" content="Warning" />,
          <Badge color="danger" content="Danger" />,
          <Badge color="info" content="Info" />,
          <Badge color="neutral" content="Neutral" />,
        ),
      [
        example('Primary', '<Badge color="primary" content="Primary" />', () => (
          <Badge color="primary" content="Primary" />
        )),
        example('Secondary', '<Badge color="secondary" content="Secondary" />', () => (
          <Badge color="secondary" content="Secondary" />
        )),
        example('Success', '<Badge color="success" content="Success" />', () => (
          <Badge color="success" content="Success" />
        )),
        example('Warning', '<Badge color="warning" content="Warning" />', () => (
          <Badge color="warning" content="Warning" />
        )),
        example('Danger', '<Badge color="danger" content="Danger" />', () => (
          <Badge color="danger" content="Danger" />
        )),
        example('Info', '<Badge color="info" content="Info" />', () => (
          <Badge color="info" content="Info" />
        )),
        example('Neutral', '<Badge color="neutral" content="Neutral" />', () => (
          <Badge color="neutral" content="Neutral" />
        )),
      ],
    ),
    example(
      'Sizes',
      '<Badge size="sm" content={8} />\n<Badge size="md" content={8} />\n<Badge size="lg" content={8} />',
      () =>
        row(
          <Badge size="sm" content={8} />,
          <Badge size="md" content={8} />,
          <Badge size="lg" content={8} />,
        ),
      [
        example('SM', '<Badge size="sm" content={8} />', () => (
          <Badge size="sm" content={8} />
        )),
        example('MD', '<Badge size="md" content={8} />', () => (
          <Badge size="md" content={8} />
        )),
        example('LG', '<Badge size="lg" content={8} />', () => (
          <Badge size="lg" content={8} />
        )),
      ],
    ),
    example(
      'Placement',
      '<Badge placement="top-start" content={2}><Button variant="outline">Inbox</Button></Badge>\n<Badge placement="top-end" content={2}><Button variant="outline">Inbox</Button></Badge>\n<Badge placement="bottom-start" content={2}><Button variant="outline">Inbox</Button></Badge>\n<Badge placement="bottom-end" content={2}><Button variant="outline">Inbox</Button></Badge>',
      () =>
        row(
          <Badge placement="top-start" content={2}>
            <Button variant="outline">Inbox</Button>
          </Badge>,
          <Badge placement="top-end" content={2}>
            <Button variant="outline">Inbox</Button>
          </Badge>,
          <Badge placement="bottom-start" content={2}>
            <Button variant="outline">Inbox</Button>
          </Badge>,
          <Badge placement="bottom-end" content={2}>
            <Button variant="outline">Inbox</Button>
          </Badge>,
        ),
      [
        example(
          'top-start',
          '<Badge placement="top-start" content={2}><Button variant="outline">Inbox</Button></Badge>',
          () => (
            <Badge placement="top-start" content={2}>
              <Button variant="outline">Inbox</Button>
            </Badge>
          ),
        ),
        example(
          'top-end',
          '<Badge placement="top-end" content={2}><Button variant="outline">Inbox</Button></Badge>',
          () => (
            <Badge placement="top-end" content={2}>
              <Button variant="outline">Inbox</Button>
            </Badge>
          ),
        ),
        example(
          'bottom-start',
          '<Badge placement="bottom-start" content={2}><Button variant="outline">Inbox</Button></Badge>',
          () => (
            <Badge placement="bottom-start" content={2}>
              <Button variant="outline">Inbox</Button>
            </Badge>
          ),
        ),
        example(
          'bottom-end',
          '<Badge placement="bottom-end" content={2}><Button variant="outline">Inbox</Button></Badge>',
          () => (
            <Badge placement="bottom-end" content={2}>
              <Button variant="outline">Inbox</Button>
            </Badge>
          ),
        ),
      ],
    ),
    example(
      'Count',
      '<Badge content={120} max={99}><Button variant="outline">Inbox</Button></Badge>\n<Badge content={0} showZero><Button variant="outline">Inbox</Button></Badge>',
      () =>
        row(
          <Badge content={120} max={99}>
            <Button variant="outline">Inbox</Button>
          </Badge>,
          <Badge content={0} showZero>
            <Button variant="outline">Inbox</Button>
          </Badge>,
        ),
      [
        example(
          'Max',
          '<Badge content={120} max={99}><Button variant="outline">Inbox</Button></Badge>',
          () => (
            <Badge content={120} max={99}>
              <Button variant="outline">Inbox</Button>
            </Badge>
          ),
        ),
        example(
          'Show zero',
          '<Badge content={0} showZero><Button variant="outline">Inbox</Button></Badge>',
          () => (
            <Badge content={0} showZero>
              <Button variant="outline">Inbox</Button>
            </Badge>
          ),
        ),
      ],
    ),
  ],
  props: [
    {
      name: 'content',
      type: 'ReactNode',
      description: 'Text or number inside the badge.',
    },
    {
      name: 'max',
      type: 'number',
      defaultValue: '99',
      description: 'Larger numbers show as max+.',
    },
    {
      name: 'showZero',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Show the badge when content is 0.',
    },
    {
      name: 'invisible',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Hide the badge.',
    },
    {
      name: 'variant',
      type: "'standard' | 'dot'",
      defaultValue: "'standard'",
      description: 'Count or dot.',
    },
    {
      name: 'appearance',
      type: "'solid' | 'soft' | 'outline'",
      defaultValue: "'solid'",
      description: 'Fill style.',
    },
    {
      name: 'color',
      type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'",
      defaultValue: "'primary'",
      description: 'Color role.',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg'",
      defaultValue: "'md'",
      description: 'Badge size.',
    },
    {
      name: 'placement',
      type: "'top-end' | 'top-start' | 'bottom-end' | 'bottom-start'",
      defaultValue: "'top-end'",
      description: 'Corner of the wrapped element.',
    },
    {
      name: 'overlap',
      type: "'rectangular' | 'circular'",
      defaultValue: "'rectangular'",
      description: 'Shape of the wrapped element.',
    },
    {
      name: 'offset',
      type: '[number | string, number | string]',
      description: 'Nudge the badge on x and y.',
    },
    {
      name: 'outline',
      type: 'boolean',
      defaultValue: 'true',
      description: 'Ring around an overlaid badge.',
    },
    { name: 'prefixIcon', type: 'ReactNode', description: 'Icon before the content.' },
    { name: 'suffixIcon', type: 'ReactNode', description: 'Icon after the content.' },
  ],
  accessibility: [
    'A dot has no text, so describe the status in the wrapped element label.',
  ],
  usageNotes: ['Use badges for short values only.'],
}
