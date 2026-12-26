import { RadioGroup, Radio } from 'kigwa-ui'

import { example } from '../makeExample'
import type { ComponentDoc } from '../types'
import { row } from './row'

export const radioGroupDoc: ComponentDoc = {
  slug: 'radio-group',
  title: 'RadioGroup',
  description: 'Pick one option from a set.',
  importStatement: "import { RadioGroup, Radio } from 'kigwa-ui';",
  examples: [
    example(
      'Orientation',
      '<RadioGroup label="Plan" defaultValue="free"><Radio value="free" label="Free" /><Radio value="pro" label="Pro" /></RadioGroup>\n<RadioGroup label="Plan" defaultValue="free" orientation="horizontal"><Radio value="free" label="Free" /><Radio value="pro" label="Pro" /></RadioGroup>',
      () =>
        row(
          <RadioGroup label="Plan" defaultValue="free">
            <Radio value="free" label="Free" />
            <Radio value="pro" label="Pro" />
          </RadioGroup>,
          <RadioGroup label="Plan" defaultValue="free" orientation="horizontal">
            <Radio value="free" label="Free" />
            <Radio value="pro" label="Pro" />
          </RadioGroup>,
        ),
      [
        example(
          'Vertical',
          '<RadioGroup label="Plan" defaultValue="free"><Radio value="free" label="Free" /><Radio value="pro" label="Pro" /></RadioGroup>',
          () => (
            <RadioGroup label="Plan" defaultValue="free">
              <Radio value="free" label="Free" />
              <Radio value="pro" label="Pro" />
            </RadioGroup>
          ),
        ),
        example(
          'Horizontal',
          '<RadioGroup label="Plan" defaultValue="free" orientation="horizontal"><Radio value="free" label="Free" /><Radio value="pro" label="Pro" /></RadioGroup>',
          () => (
            <RadioGroup label="Plan" defaultValue="free" orientation="horizontal">
              <Radio value="free" label="Free" />
              <Radio value="pro" label="Pro" />
            </RadioGroup>
          ),
        ),
      ],
    ),
    example(
      'Sizes',
      '<RadioGroup label="Plan" defaultValue="free" size="sm"><Radio value="free" label="Free" /><Radio value="pro" label="Pro" /></RadioGroup>\n<RadioGroup label="Plan" defaultValue="free" size="md"><Radio value="free" label="Free" /><Radio value="pro" label="Pro" /></RadioGroup>\n<RadioGroup label="Plan" defaultValue="free" size="lg"><Radio value="free" label="Free" /><Radio value="pro" label="Pro" /></RadioGroup>',
      () =>
        row(
          <RadioGroup label="Plan" defaultValue="free" size="sm">
            <Radio value="free" label="Free" />
            <Radio value="pro" label="Pro" />
          </RadioGroup>,
          <RadioGroup label="Plan" defaultValue="free" size="md">
            <Radio value="free" label="Free" />
            <Radio value="pro" label="Pro" />
          </RadioGroup>,
          <RadioGroup label="Plan" defaultValue="free" size="lg">
            <Radio value="free" label="Free" />
            <Radio value="pro" label="Pro" />
          </RadioGroup>,
        ),
      [
        example(
          'SM',
          '<RadioGroup label="Plan" defaultValue="free" size="sm"><Radio value="free" label="Free" /><Radio value="pro" label="Pro" /></RadioGroup>',
          () => (
            <RadioGroup label="Plan" defaultValue="free" size="sm">
              <Radio value="free" label="Free" />
              <Radio value="pro" label="Pro" />
            </RadioGroup>
          ),
        ),
        example(
          'MD',
          '<RadioGroup label="Plan" defaultValue="free" size="md"><Radio value="free" label="Free" /><Radio value="pro" label="Pro" /></RadioGroup>',
          () => (
            <RadioGroup label="Plan" defaultValue="free" size="md">
              <Radio value="free" label="Free" />
              <Radio value="pro" label="Pro" />
            </RadioGroup>
          ),
        ),
        example(
          'LG',
          '<RadioGroup label="Plan" defaultValue="free" size="lg"><Radio value="free" label="Free" /><Radio value="pro" label="Pro" /></RadioGroup>',
          () => (
            <RadioGroup label="Plan" defaultValue="free" size="lg">
              <Radio value="free" label="Free" />
              <Radio value="pro" label="Pro" />
            </RadioGroup>
          ),
        ),
      ],
    ),
    example(
      'Colors',
      '<RadioGroup label="Plan" defaultValue="free" color="primary"><Radio value="free" label="Free" /><Radio value="pro" label="Pro" /></RadioGroup>\n<RadioGroup label="Plan" defaultValue="free" color="success"><Radio value="free" label="Free" /><Radio value="pro" label="Pro" /></RadioGroup>\n<RadioGroup label="Plan" defaultValue="free" color="danger"><Radio value="free" label="Free" /><Radio value="pro" label="Pro" /></RadioGroup>',
      () =>
        row(
          <RadioGroup label="Plan" defaultValue="free" color="primary">
            <Radio value="free" label="Free" />
            <Radio value="pro" label="Pro" />
          </RadioGroup>,
          <RadioGroup label="Plan" defaultValue="free" color="success">
            <Radio value="free" label="Free" />
            <Radio value="pro" label="Pro" />
          </RadioGroup>,
          <RadioGroup label="Plan" defaultValue="free" color="danger">
            <Radio value="free" label="Free" />
            <Radio value="pro" label="Pro" />
          </RadioGroup>,
        ),
      [
        example(
          'Primary',
          '<RadioGroup label="Plan" defaultValue="free" color="primary"><Radio value="free" label="Free" /><Radio value="pro" label="Pro" /></RadioGroup>',
          () => (
            <RadioGroup label="Plan" defaultValue="free" color="primary">
              <Radio value="free" label="Free" />
              <Radio value="pro" label="Pro" />
            </RadioGroup>
          ),
        ),
        example(
          'Success',
          '<RadioGroup label="Plan" defaultValue="free" color="success"><Radio value="free" label="Free" /><Radio value="pro" label="Pro" /></RadioGroup>',
          () => (
            <RadioGroup label="Plan" defaultValue="free" color="success">
              <Radio value="free" label="Free" />
              <Radio value="pro" label="Pro" />
            </RadioGroup>
          ),
        ),
        example(
          'Danger',
          '<RadioGroup label="Plan" defaultValue="free" color="danger"><Radio value="free" label="Free" /><Radio value="pro" label="Pro" /></RadioGroup>',
          () => (
            <RadioGroup label="Plan" defaultValue="free" color="danger">
              <Radio value="free" label="Free" />
              <Radio value="pro" label="Pro" />
            </RadioGroup>
          ),
        ),
      ],
    ),
    example(
      'Messages',
      '<RadioGroup label="Plan" defaultValue="free" helperText="Change any time."><Radio value="free" label="Free" /><Radio value="pro" label="Pro" /></RadioGroup>\n<RadioGroup label="Plan" defaultValue="free" error="Pick a plan."><Radio value="free" label="Free" /><Radio value="pro" label="Pro" /></RadioGroup>',
      () =>
        row(
          <RadioGroup label="Plan" defaultValue="free" helperText="Change any time.">
            <Radio value="free" label="Free" />
            <Radio value="pro" label="Pro" />
          </RadioGroup>,
          <RadioGroup label="Plan" defaultValue="free" error="Pick a plan.">
            <Radio value="free" label="Free" />
            <Radio value="pro" label="Pro" />
          </RadioGroup>,
        ),
      [
        example(
          'Helper text',
          '<RadioGroup label="Plan" defaultValue="free" helperText="Change any time."><Radio value="free" label="Free" /><Radio value="pro" label="Pro" /></RadioGroup>',
          () => (
            <RadioGroup label="Plan" defaultValue="free" helperText="Change any time.">
              <Radio value="free" label="Free" />
              <Radio value="pro" label="Pro" />
            </RadioGroup>
          ),
        ),
        example(
          'Error',
          '<RadioGroup label="Plan" defaultValue="free" error="Pick a plan."><Radio value="free" label="Free" /><Radio value="pro" label="Pro" /></RadioGroup>',
          () => (
            <RadioGroup label="Plan" defaultValue="free" error="Pick a plan.">
              <Radio value="free" label="Free" />
              <Radio value="pro" label="Pro" />
            </RadioGroup>
          ),
        ),
      ],
    ),
    example(
      'Disabled',
      '<RadioGroup label="Plan" defaultValue="free" disabled><Radio value="free" label="Free" /><Radio value="pro" label="Pro" /></RadioGroup>',
      () => (
        <RadioGroup label="Plan" defaultValue="free" disabled>
          <Radio value="free" label="Free" />
          <Radio value="pro" label="Pro" />
        </RadioGroup>
      ),
    ),
  ],
  props: [
    { name: 'label', type: 'ReactNode', description: 'Group legend.' },
    { name: 'value', type: 'string', description: 'Controlled value.' },
    { name: 'defaultValue', type: 'string', description: 'Initial value.' },
    {
      name: 'onValueChange',
      type: '(value: string) => void',
      description: 'Runs on change.',
    },
    {
      name: 'orientation',
      type: "'horizontal' | 'vertical'",
      defaultValue: "'vertical'",
      description: 'Direction.',
    },
    { name: 'helperText', type: 'ReactNode', description: 'Hint.' },
    { name: 'error', type: 'ReactNode', description: 'Error message.' },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg'",
      defaultValue: "'md'",
      description: 'Radio size.',
    },
    {
      name: 'color',
      type: 'Color',
      defaultValue: "'primary'",
      description: 'Checked color.',
    },
    { name: 'Radio.value', type: 'string', description: 'Required value of one option.' },
  ],
  accessibility: [
    'Renders a fieldset with a legend.',
    'Arrow keys move between options.',
  ],
  usageNotes: ['Use for two to five options.'],
}
