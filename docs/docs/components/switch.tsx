import { Switch } from 'kigwa-ui'

import { example } from '../makeExample'
import type { ComponentDoc } from '../types'
import { row } from './row'

export const switchDoc: ComponentDoc = {
  slug: 'switch',
  title: 'Switch',
  description: 'A setting that applies immediately.',
  importStatement: "import { Switch } from 'kigwa-ui';",
  examples: [
    example(
      'States',
      '<Switch label="Notifications" />\n<Switch label="Notifications" defaultChecked />\n<Switch label="Notifications" loading />\n<Switch label="Notifications" disabled />',
      () =>
        row(
          <Switch label="Notifications" />,
          <Switch label="Notifications" defaultChecked />,
          <Switch label="Notifications" loading />,
          <Switch label="Notifications" disabled />,
        ),
      [
        example('Off', '<Switch label="Notifications" />', () => (
          <Switch label="Notifications" />
        )),
        example('On', '<Switch label="Notifications" defaultChecked />', () => (
          <Switch label="Notifications" defaultChecked />
        )),
        example('Loading', '<Switch label="Notifications" loading />', () => (
          <Switch label="Notifications" loading />
        )),
        example('Disabled', '<Switch label="Notifications" disabled />', () => (
          <Switch label="Notifications" disabled />
        )),
      ],
    ),
    example(
      'Sizes',
      '<Switch label="Notifications" size="sm" />\n<Switch label="Notifications" size="md" />\n<Switch label="Notifications" size="lg" />',
      () =>
        row(
          <Switch label="Notifications" size="sm" />,
          <Switch label="Notifications" size="md" />,
          <Switch label="Notifications" size="lg" />,
        ),
      [
        example('SM', '<Switch label="Notifications" size="sm" />', () => (
          <Switch label="Notifications" size="sm" />
        )),
        example('MD', '<Switch label="Notifications" size="md" />', () => (
          <Switch label="Notifications" size="md" />
        )),
        example('LG', '<Switch label="Notifications" size="lg" />', () => (
          <Switch label="Notifications" size="lg" />
        )),
      ],
    ),
    example(
      'Colors',
      '<Switch label="Primary" color="primary" defaultChecked />\n<Switch label="Secondary" color="secondary" defaultChecked />\n<Switch label="Success" color="success" defaultChecked />\n<Switch label="Warning" color="warning" defaultChecked />\n<Switch label="Danger" color="danger" defaultChecked />\n<Switch label="Info" color="info" defaultChecked />\n<Switch label="Neutral" color="neutral" defaultChecked />',
      () =>
        row(
          <Switch label="Primary" color="primary" defaultChecked />,
          <Switch label="Secondary" color="secondary" defaultChecked />,
          <Switch label="Success" color="success" defaultChecked />,
          <Switch label="Warning" color="warning" defaultChecked />,
          <Switch label="Danger" color="danger" defaultChecked />,
          <Switch label="Info" color="info" defaultChecked />,
          <Switch label="Neutral" color="neutral" defaultChecked />,
        ),
      [
        example(
          'Primary',
          '<Switch label="Primary" color="primary" defaultChecked />',
          () => <Switch label="Primary" color="primary" defaultChecked />,
        ),
        example(
          'Secondary',
          '<Switch label="Secondary" color="secondary" defaultChecked />',
          () => <Switch label="Secondary" color="secondary" defaultChecked />,
        ),
        example(
          'Success',
          '<Switch label="Success" color="success" defaultChecked />',
          () => <Switch label="Success" color="success" defaultChecked />,
        ),
        example(
          'Warning',
          '<Switch label="Warning" color="warning" defaultChecked />',
          () => <Switch label="Warning" color="warning" defaultChecked />,
        ),
        example(
          'Danger',
          '<Switch label="Danger" color="danger" defaultChecked />',
          () => <Switch label="Danger" color="danger" defaultChecked />,
        ),
        example('Info', '<Switch label="Info" color="info" defaultChecked />', () => (
          <Switch label="Info" color="info" defaultChecked />
        )),
        example(
          'Neutral',
          '<Switch label="Neutral" color="neutral" defaultChecked />',
          () => <Switch label="Neutral" color="neutral" defaultChecked />,
        ),
      ],
    ),
    example(
      'Label',
      '<Switch label="Notifications" description="Email and push." />\n<Switch label="Notifications" labelPlacement="start" />',
      () =>
        row(
          <Switch label="Notifications" description="Email and push." />,
          <Switch label="Notifications" labelPlacement="start" />,
        ),
      [
        example(
          'Description',
          '<Switch label="Notifications" description="Email and push." />',
          () => <Switch label="Notifications" description="Email and push." />,
        ),
        example(
          'Start',
          '<Switch label="Notifications" labelPlacement="start" />',
          () => <Switch label="Notifications" labelPlacement="start" />,
        ),
      ],
    ),
  ],
  props: [
    { name: 'label', type: 'ReactNode', description: 'Text beside the switch.' },
    { name: 'description', type: 'ReactNode', description: 'Extra line.' },
    {
      name: 'loading',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Busy and disabled.',
    },
    {
      name: 'invalid',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Error state.',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg'",
      defaultValue: "'md'",
      description: 'Switch size.',
    },
    { name: 'color', type: 'Color', defaultValue: "'primary'", description: 'On color.' },
    {
      name: 'labelPlacement',
      type: "'start' | 'end'",
      defaultValue: "'end'",
      description: 'Label side.',
    },
    {
      name: 'onCheckedChange',
      type: '(checked: boolean) => void',
      description: 'Runs on change.',
    },
  ],
  accessibility: ['Has role="switch".'],
  usageNotes: ['Use when the change takes effect at once.'],
}
