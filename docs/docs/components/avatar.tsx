import { Avatar, AvatarGroup } from 'kigwa-ui'

import { example } from '../makeExample'
import type { ComponentDoc } from '../types'
import { row } from './row'

export const avatarDoc: ComponentDoc = {
  slug: 'avatar',
  title: 'Avatar',
  description: 'A person or item shown as an image, initial or icon.',
  importStatement: "import { Avatar, AvatarGroup } from 'kigwa-ui';",
  examples: [
    example(
      'Content',
      '<Avatar alt="Asha" />\n<Avatar />\n<Avatar>YK</Avatar>',
      () => row(<Avatar alt="Asha" />, <Avatar />, <Avatar>YK</Avatar>),
      [
        example('Initial', '<Avatar alt="Asha" />', () => <Avatar alt="Asha" />),
        example('Icon fallback', '<Avatar />', () => <Avatar />),
        example('Custom text', '<Avatar>YK</Avatar>', () => <Avatar>YK</Avatar>),
      ],
    ),
    example(
      'Variants',
      '<Avatar alt="Asha" variant="circular" />\n<Avatar alt="Asha" variant="rounded" />\n<Avatar alt="Asha" variant="square" />',
      () =>
        row(
          <Avatar alt="Asha" variant="circular" />,
          <Avatar alt="Asha" variant="rounded" />,
          <Avatar alt="Asha" variant="square" />,
        ),
      [
        example('Circular', '<Avatar alt="Asha" variant="circular" />', () => (
          <Avatar alt="Asha" variant="circular" />
        )),
        example('Rounded', '<Avatar alt="Asha" variant="rounded" />', () => (
          <Avatar alt="Asha" variant="rounded" />
        )),
        example('Square', '<Avatar alt="Asha" variant="square" />', () => (
          <Avatar alt="Asha" variant="square" />
        )),
      ],
    ),
    example(
      'Sizes',
      '<Avatar alt="Asha" size="xs" />\n<Avatar alt="Asha" size="sm" />\n<Avatar alt="Asha" size="md" />\n<Avatar alt="Asha" size="lg" />\n<Avatar alt="Asha" size="xl" />',
      () =>
        row(
          <Avatar alt="Asha" size="xs" />,
          <Avatar alt="Asha" size="sm" />,
          <Avatar alt="Asha" size="md" />,
          <Avatar alt="Asha" size="lg" />,
          <Avatar alt="Asha" size="xl" />,
        ),
      [
        example('XS', '<Avatar alt="Asha" size="xs" />', () => (
          <Avatar alt="Asha" size="xs" />
        )),
        example('SM', '<Avatar alt="Asha" size="sm" />', () => (
          <Avatar alt="Asha" size="sm" />
        )),
        example('MD', '<Avatar alt="Asha" size="md" />', () => (
          <Avatar alt="Asha" size="md" />
        )),
        example('LG', '<Avatar alt="Asha" size="lg" />', () => (
          <Avatar alt="Asha" size="lg" />
        )),
        example('XL', '<Avatar alt="Asha" size="xl" />', () => (
          <Avatar alt="Asha" size="xl" />
        )),
      ],
    ),
    example(
      'Colors',
      '<Avatar alt="Asha" color="primary" />\n<Avatar alt="Asha" color="secondary" />\n<Avatar alt="Asha" color="success" />\n<Avatar alt="Asha" color="warning" />\n<Avatar alt="Asha" color="danger" />\n<Avatar alt="Asha" color="info" />\n<Avatar alt="Asha" color="neutral" />',
      () =>
        row(
          <Avatar alt="Asha" color="primary" />,
          <Avatar alt="Asha" color="secondary" />,
          <Avatar alt="Asha" color="success" />,
          <Avatar alt="Asha" color="warning" />,
          <Avatar alt="Asha" color="danger" />,
          <Avatar alt="Asha" color="info" />,
          <Avatar alt="Asha" color="neutral" />,
        ),
      [
        example('Primary', '<Avatar alt="Asha" color="primary" />', () => (
          <Avatar alt="Asha" color="primary" />
        )),
        example('Secondary', '<Avatar alt="Asha" color="secondary" />', () => (
          <Avatar alt="Asha" color="secondary" />
        )),
        example('Success', '<Avatar alt="Asha" color="success" />', () => (
          <Avatar alt="Asha" color="success" />
        )),
        example('Warning', '<Avatar alt="Asha" color="warning" />', () => (
          <Avatar alt="Asha" color="warning" />
        )),
        example('Danger', '<Avatar alt="Asha" color="danger" />', () => (
          <Avatar alt="Asha" color="danger" />
        )),
        example('Info', '<Avatar alt="Asha" color="info" />', () => (
          <Avatar alt="Asha" color="info" />
        )),
        example('Neutral', '<Avatar alt="Asha" color="neutral" />', () => (
          <Avatar alt="Asha" color="neutral" />
        )),
      ],
    ),
    example(
      'Status',
      '<Avatar alt="Asha" status="online" />\n<Avatar alt="Asha" status="offline" />\n<Avatar alt="Asha" status="away" />\n<Avatar alt="Asha" status="busy" />',
      () =>
        row(
          <Avatar alt="Asha" status="online" />,
          <Avatar alt="Asha" status="offline" />,
          <Avatar alt="Asha" status="away" />,
          <Avatar alt="Asha" status="busy" />,
        ),
      [
        example('Online', '<Avatar alt="Asha" status="online" />', () => (
          <Avatar alt="Asha" status="online" />
        )),
        example('Offline', '<Avatar alt="Asha" status="offline" />', () => (
          <Avatar alt="Asha" status="offline" />
        )),
        example('Away', '<Avatar alt="Asha" status="away" />', () => (
          <Avatar alt="Asha" status="away" />
        )),
        example('Busy', '<Avatar alt="Asha" status="busy" />', () => (
          <Avatar alt="Asha" status="busy" />
        )),
      ],
    ),
    example('Bordered', '<Avatar alt="Asha" bordered color="primary" />', () => (
      <Avatar alt="Asha" bordered color="primary" />
    )),
    example(
      'Avatar group',
      '<AvatarGroup><Avatar alt="Asha" /><Avatar alt="Ravi" /><Avatar alt="Meera" /><Avatar alt="Kabir" /></AvatarGroup>\n<AvatarGroup stack={false}><Avatar alt="Asha" /><Avatar alt="Ravi" /><Avatar alt="Meera" /><Avatar alt="Kabir" /></AvatarGroup>\n<AvatarGroup max={3}><Avatar alt="Asha" /><Avatar alt="Ravi" /><Avatar alt="Meera" /><Avatar alt="Kabir" /></AvatarGroup>',
      () =>
        row(
          <AvatarGroup>
            <Avatar alt="Asha" />
            <Avatar alt="Ravi" />
            <Avatar alt="Meera" />
            <Avatar alt="Kabir" />
          </AvatarGroup>,
          <AvatarGroup stack={false}>
            <Avatar alt="Asha" />
            <Avatar alt="Ravi" />
            <Avatar alt="Meera" />
            <Avatar alt="Kabir" />
          </AvatarGroup>,
          <AvatarGroup max={3}>
            <Avatar alt="Asha" />
            <Avatar alt="Ravi" />
            <Avatar alt="Meera" />
            <Avatar alt="Kabir" />
          </AvatarGroup>,
        ),
      [
        example(
          'Stacked',
          '<AvatarGroup><Avatar alt="Asha" /><Avatar alt="Ravi" /><Avatar alt="Meera" /><Avatar alt="Kabir" /></AvatarGroup>',
          () => (
            <AvatarGroup>
              <Avatar alt="Asha" />
              <Avatar alt="Ravi" />
              <Avatar alt="Meera" />
              <Avatar alt="Kabir" />
            </AvatarGroup>
          ),
        ),
        example(
          'Spaced',
          '<AvatarGroup stack={false}><Avatar alt="Asha" /><Avatar alt="Ravi" /><Avatar alt="Meera" /><Avatar alt="Kabir" /></AvatarGroup>',
          () => (
            <AvatarGroup stack={false}>
              <Avatar alt="Asha" />
              <Avatar alt="Ravi" />
              <Avatar alt="Meera" />
              <Avatar alt="Kabir" />
            </AvatarGroup>
          ),
        ),
        example(
          'Max',
          '<AvatarGroup max={3}><Avatar alt="Asha" /><Avatar alt="Ravi" /><Avatar alt="Meera" /><Avatar alt="Kabir" /></AvatarGroup>',
          () => (
            <AvatarGroup max={3}>
              <Avatar alt="Asha" />
              <Avatar alt="Ravi" />
              <Avatar alt="Meera" />
              <Avatar alt="Kabir" />
            </AvatarGroup>
          ),
        ),
      ],
    ),
  ],
  props: [
    { name: 'src', type: 'string', description: 'Image URL.' },
    { name: 'srcSet', type: 'string', description: 'Responsive image sources.' },
    { name: 'sizes', type: 'string', description: 'Sizes for srcSet.' },
    {
      name: 'alt',
      type: 'string',
      description: 'Name; its first letter is the fallback.',
    },
    {
      name: 'imgProps',
      type: 'ImgHTMLAttributes',
      description: 'Passed to the img element.',
    },
    { name: 'onError', type: '() => void', description: 'Runs when the image fails.' },
    {
      name: 'variant',
      type: "'circular' | 'rounded' | 'square'",
      defaultValue: "'circular'",
      description: 'Shape.',
    },
    {
      name: 'size',
      type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'",
      defaultValue: "'md'",
      description: 'Size.',
    },
    {
      name: 'color',
      type: "'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'",
      defaultValue: "'neutral'",
      description: 'Fallback color.',
    },
    {
      name: 'bordered',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Colored ring.',
    },
    {
      name: 'status',
      type: "'online' | 'offline' | 'away' | 'busy'",
      description: 'Status dot.',
    },
    {
      name: 'AvatarGroup.size',
      type: 'AvatarSize',
      description: 'Size for all children.',
    },
    {
      name: 'AvatarGroup.stack',
      type: 'boolean',
      defaultValue: 'true',
      description: 'Overlap the avatars.',
    },
    {
      name: 'AvatarGroup.spacing',
      type: 'number',
      defaultValue: '8',
      description: 'Gap or overlap in px.',
    },
    {
      name: 'AvatarGroup.max',
      type: 'number',
      defaultValue: '5',
      description: 'Most items shown.',
    },
    { name: 'AvatarGroup.total', type: 'number', description: 'Real total count.' },
    {
      name: 'AvatarGroup.renderSurplus',
      type: '(n: number) => ReactNode',
      description: 'Custom +n content.',
    },
  ],
  accessibility: ['Give alt text so the avatar has an accessible name.'],
  usageNotes: ['Use AvatarGroup to show several people.'],
}
