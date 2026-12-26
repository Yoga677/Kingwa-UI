import { Input, FormField } from 'kigwa-ui'

import { example } from '../makeExample'
import type { ComponentDoc } from '../types'
import { row } from './row'

export const inputDoc: ComponentDoc = {
  slug: 'input',
  title: 'Input',
  description: 'A single-line text field.',
  importStatement: "import { Input, FormField } from 'kigwa-ui';",
  examples: [
    example(
      'Variants',
      '<Input aria-label="Name" placeholder="Your name" variant="outline" />\n<Input aria-label="Name" placeholder="Your name" variant="filled" />\n<Input aria-label="Name" placeholder="Your name" variant="underline" />',
      () =>
        row(
          <Input aria-label="Name" placeholder="Your name" variant="outline" />,
          <Input aria-label="Name" placeholder="Your name" variant="filled" />,
          <Input aria-label="Name" placeholder="Your name" variant="underline" />,
        ),
      [
        example(
          'Outline',
          '<Input aria-label="Name" placeholder="Your name" variant="outline" />',
          () => <Input aria-label="Name" placeholder="Your name" variant="outline" />,
        ),
        example(
          'Filled',
          '<Input aria-label="Name" placeholder="Your name" variant="filled" />',
          () => <Input aria-label="Name" placeholder="Your name" variant="filled" />,
        ),
        example(
          'Underline',
          '<Input aria-label="Name" placeholder="Your name" variant="underline" />',
          () => <Input aria-label="Name" placeholder="Your name" variant="underline" />,
        ),
      ],
    ),
    example(
      'Sizes',
      '<Input aria-label="Name" placeholder="Your name" size="sm" />\n<Input aria-label="Name" placeholder="Your name" size="md" />\n<Input aria-label="Name" placeholder="Your name" size="lg" />',
      () =>
        row(
          <Input aria-label="Name" placeholder="Your name" size="sm" />,
          <Input aria-label="Name" placeholder="Your name" size="md" />,
          <Input aria-label="Name" placeholder="Your name" size="lg" />,
        ),
      [
        example(
          'SM',
          '<Input aria-label="Name" placeholder="Your name" size="sm" />',
          () => <Input aria-label="Name" placeholder="Your name" size="sm" />,
        ),
        example(
          'MD',
          '<Input aria-label="Name" placeholder="Your name" size="md" />',
          () => <Input aria-label="Name" placeholder="Your name" size="md" />,
        ),
        example(
          'LG',
          '<Input aria-label="Name" placeholder="Your name" size="lg" />',
          () => <Input aria-label="Name" placeholder="Your name" size="lg" />,
        ),
      ],
    ),
    example(
      'Types',
      '<Input type="email" aria-label="Email" placeholder="you@example.com" />\n<Input type="password" aria-label="Password" passwordToggle />\n<Input type="number" aria-label="Quantity" defaultValue={1} />',
      () =>
        row(
          <Input type="email" aria-label="Email" placeholder="you@example.com" />,
          <Input type="password" aria-label="Password" passwordToggle />,
          <Input type="number" aria-label="Quantity" defaultValue={1} />,
        ),
      [
        example(
          'Email',
          '<Input type="email" aria-label="Email" placeholder="you@example.com" />',
          () => <Input type="email" aria-label="Email" placeholder="you@example.com" />,
        ),
        example(
          'Password',
          '<Input type="password" aria-label="Password" passwordToggle />',
          () => <Input type="password" aria-label="Password" passwordToggle />,
        ),
        example(
          'Number',
          '<Input type="number" aria-label="Quantity" defaultValue={1} />',
          () => <Input type="number" aria-label="Quantity" defaultValue={1} />,
        ),
      ],
    ),
    example(
      'Adornments',
      '<Input aria-label="Name" placeholder="Your name" startAdornment="@" />\n<Input aria-label="Weight" endAdornment="kg" />',
      () =>
        row(
          <Input aria-label="Name" placeholder="Your name" startAdornment="@" />,
          <Input aria-label="Weight" endAdornment="kg" />,
        ),
      [
        example(
          'Start',
          '<Input aria-label="Name" placeholder="Your name" startAdornment="@" />',
          () => <Input aria-label="Name" placeholder="Your name" startAdornment="@" />,
        ),
        example('End', '<Input aria-label="Weight" endAdornment="kg" />', () => (
          <Input aria-label="Weight" endAdornment="kg" />
        )),
      ],
    ),
    example(
      'States',
      '<Input aria-label="Name" placeholder="Your name" invalid />\n<Input aria-label="Name" placeholder="Your name" disabled />\n<Input aria-label="Code" readOnly defaultValue="KG-01" />',
      () =>
        row(
          <Input aria-label="Name" placeholder="Your name" invalid />,
          <Input aria-label="Name" placeholder="Your name" disabled />,
          <Input aria-label="Code" readOnly defaultValue="KG-01" />,
        ),
      [
        example(
          'Invalid',
          '<Input aria-label="Name" placeholder="Your name" invalid />',
          () => <Input aria-label="Name" placeholder="Your name" invalid />,
        ),
        example(
          'Disabled',
          '<Input aria-label="Name" placeholder="Your name" disabled />',
          () => <Input aria-label="Name" placeholder="Your name" disabled />,
        ),
        example(
          'Read only',
          '<Input aria-label="Code" readOnly defaultValue="KG-01" />',
          () => <Input aria-label="Code" readOnly defaultValue="KG-01" />,
        ),
      ],
    ),
    example(
      'With form field',
      '<FormField label="Email" helperText="We never share it." required><Input type="email" /></FormField>',
      () => (
        <FormField label="Email" helperText="We never share it." required>
          <Input type="email" />
        </FormField>
      ),
    ),
  ],
  props: [
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg'",
      defaultValue: "'md'",
      description: 'Height and text size.',
    },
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
      name: 'startAdornment',
      type: 'ReactNode',
      description: 'Content before the text.',
    },
    { name: 'endAdornment', type: 'ReactNode', description: 'Content after the text.' },
    {
      name: 'passwordToggle',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Show/hide for passwords.',
    },
  ],
  accessibility: ['Give every input a label or aria-label.'],
  usageNotes: ['Placeholder is not a replacement for a label.'],
}
