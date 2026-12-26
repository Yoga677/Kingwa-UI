import { Checkbox } from 'kigwa-ui'

import { example } from '../makeExample'
import type { ComponentDoc } from '../types'
import { row } from './row'

export const checkboxDoc: ComponentDoc = {
  slug: 'checkbox',
  title: 'Checkbox',
  description: 'Turn an option on or off, or select several.',
  importStatement: "import { Checkbox } from 'kigwa-ui';",
  examples: [
    example(
      'States',
      '<Checkbox label="Accept terms" />\n<Checkbox label="Accept terms" defaultChecked />\n<Checkbox label="Accept terms" indeterminate />\n<Checkbox label="Accept terms" disabled />\n<Checkbox label="Accept terms" invalid />',
      () =>
        row(
          <Checkbox label="Accept terms" />,
          <Checkbox label="Accept terms" defaultChecked />,
          <Checkbox label="Accept terms" indeterminate />,
          <Checkbox label="Accept terms" disabled />,
          <Checkbox label="Accept terms" invalid />,
        ),
      [
        example('Unchecked', '<Checkbox label="Accept terms" />', () => (
          <Checkbox label="Accept terms" />
        )),
        example('Checked', '<Checkbox label="Accept terms" defaultChecked />', () => (
          <Checkbox label="Accept terms" defaultChecked />
        )),
        example(
          'Indeterminate',
          '<Checkbox label="Accept terms" indeterminate />',
          () => <Checkbox label="Accept terms" indeterminate />,
        ),
        example('Disabled', '<Checkbox label="Accept terms" disabled />', () => (
          <Checkbox label="Accept terms" disabled />
        )),
        example('Invalid', '<Checkbox label="Accept terms" invalid />', () => (
          <Checkbox label="Accept terms" invalid />
        )),
      ],
    ),
    example(
      'Sizes',
      '<Checkbox label="Accept terms" size="sm" />\n<Checkbox label="Accept terms" size="md" />\n<Checkbox label="Accept terms" size="lg" />',
      () =>
        row(
          <Checkbox label="Accept terms" size="sm" />,
          <Checkbox label="Accept terms" size="md" />,
          <Checkbox label="Accept terms" size="lg" />,
        ),
      [
        example('SM', '<Checkbox label="Accept terms" size="sm" />', () => (
          <Checkbox label="Accept terms" size="sm" />
        )),
        example('MD', '<Checkbox label="Accept terms" size="md" />', () => (
          <Checkbox label="Accept terms" size="md" />
        )),
        example('LG', '<Checkbox label="Accept terms" size="lg" />', () => (
          <Checkbox label="Accept terms" size="lg" />
        )),
      ],
    ),
    example(
      'Colors',
      '<Checkbox label="Primary" color="primary" defaultChecked />\n<Checkbox label="Secondary" color="secondary" defaultChecked />\n<Checkbox label="Success" color="success" defaultChecked />\n<Checkbox label="Warning" color="warning" defaultChecked />\n<Checkbox label="Danger" color="danger" defaultChecked />\n<Checkbox label="Info" color="info" defaultChecked />\n<Checkbox label="Neutral" color="neutral" defaultChecked />',
      () =>
        row(
          <Checkbox label="Primary" color="primary" defaultChecked />,
          <Checkbox label="Secondary" color="secondary" defaultChecked />,
          <Checkbox label="Success" color="success" defaultChecked />,
          <Checkbox label="Warning" color="warning" defaultChecked />,
          <Checkbox label="Danger" color="danger" defaultChecked />,
          <Checkbox label="Info" color="info" defaultChecked />,
          <Checkbox label="Neutral" color="neutral" defaultChecked />,
        ),
      [
        example(
          'Primary',
          '<Checkbox label="Primary" color="primary" defaultChecked />',
          () => <Checkbox label="Primary" color="primary" defaultChecked />,
        ),
        example(
          'Secondary',
          '<Checkbox label="Secondary" color="secondary" defaultChecked />',
          () => <Checkbox label="Secondary" color="secondary" defaultChecked />,
        ),
        example(
          'Success',
          '<Checkbox label="Success" color="success" defaultChecked />',
          () => <Checkbox label="Success" color="success" defaultChecked />,
        ),
        example(
          'Warning',
          '<Checkbox label="Warning" color="warning" defaultChecked />',
          () => <Checkbox label="Warning" color="warning" defaultChecked />,
        ),
        example(
          'Danger',
          '<Checkbox label="Danger" color="danger" defaultChecked />',
          () => <Checkbox label="Danger" color="danger" defaultChecked />,
        ),
        example('Info', '<Checkbox label="Info" color="info" defaultChecked />', () => (
          <Checkbox label="Info" color="info" defaultChecked />
        )),
        example(
          'Neutral',
          '<Checkbox label="Neutral" color="neutral" defaultChecked />',
          () => <Checkbox label="Neutral" color="neutral" defaultChecked />,
        ),
      ],
    ),
    example(
      'Label',
      '<Checkbox label="Accept terms" description="You can change this later." />\n<Checkbox label="Accept terms" labelPlacement="start" />',
      () =>
        row(
          <Checkbox label="Accept terms" description="You can change this later." />,
          <Checkbox label="Accept terms" labelPlacement="start" />,
        ),
      [
        example(
          'Description',
          '<Checkbox label="Accept terms" description="You can change this later." />',
          () => (
            <Checkbox label="Accept terms" description="You can change this later." />
          ),
        ),
        example(
          'Start',
          '<Checkbox label="Accept terms" labelPlacement="start" />',
          () => <Checkbox label="Accept terms" labelPlacement="start" />,
        ),
      ],
    ),
  ],
  props: [
    { name: 'label', type: 'ReactNode', description: 'Text beside the box.' },
    { name: 'description', type: 'ReactNode', description: 'Extra line.' },
    {
      name: 'indeterminate',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Partly selected.',
    },
    {
      name: 'invalid',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Error styling.',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg'",
      defaultValue: "'md'",
      description: 'Box size.',
    },
    {
      name: 'color',
      type: 'Color',
      defaultValue: "'primary'",
      description: 'Checked color.',
    },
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
  accessibility: ['Uses a native checkbox.', 'Without a label, pass aria-label.'],
  usageNotes: ['Use a Switch for instant settings.'],
}
