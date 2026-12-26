import { FormField, Input, Textarea } from 'kigwa-ui'

import { example } from '../makeExample'
import type { ComponentDoc } from '../types'
import { row } from './row'

export const formFieldDoc: ComponentDoc = {
  slug: 'form-field',
  title: 'FormField',
  description: 'Label, hint and error around a form control.',
  importStatement: "import { FormField, Input, Textarea } from 'kigwa-ui';",
  examples: [
    example(
      'Messages',
      '<FormField label="Username" helperText="3 to 20 characters."><Input /></FormField>\n<FormField label="Username" error="Username is taken."><Input /></FormField>',
      () =>
        row(
          <FormField label="Username" helperText="3 to 20 characters.">
            <Input />
          </FormField>,
          <FormField label="Username" error="Username is taken.">
            <Input />
          </FormField>,
        ),
      [
        example(
          'Helper text',
          '<FormField label="Username" helperText="3 to 20 characters."><Input /></FormField>',
          () => (
            <FormField label="Username" helperText="3 to 20 characters.">
              <Input />
            </FormField>
          ),
        ),
        example(
          'Error',
          '<FormField label="Username" error="Username is taken."><Input /></FormField>',
          () => (
            <FormField label="Username" error="Username is taken.">
              <Input />
            </FormField>
          ),
        ),
      ],
    ),
    example(
      'States',
      '<FormField label="Username" required><Input /></FormField>\n<FormField label="Username" disabled><Input /></FormField>',
      () =>
        row(
          <FormField label="Username" required>
            <Input />
          </FormField>,
          <FormField label="Username" disabled>
            <Input />
          </FormField>,
        ),
      [
        example(
          'Required',
          '<FormField label="Username" required><Input /></FormField>',
          () => (
            <FormField label="Username" required>
              <Input />
            </FormField>
          ),
        ),
        example(
          'Disabled',
          '<FormField label="Username" disabled><Input /></FormField>',
          () => (
            <FormField label="Username" disabled>
              <Input />
            </FormField>
          ),
        ),
      ],
    ),
    example('With textarea', '<FormField label="Bio"><Textarea /></FormField>', () => (
      <FormField label="Bio">
        <Textarea />
      </FormField>
    )),
  ],
  props: [
    { name: 'label', type: 'ReactNode', description: 'Field label.' },
    { name: 'helperText', type: 'ReactNode', description: 'Hint under the control.' },
    {
      name: 'error',
      type: 'ReactNode',
      description: 'Message; marks the control invalid.',
    },
    {
      name: 'required',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Marks as required.',
    },
    {
      name: 'disabled',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Disables the control.',
    },
    { name: 'id', type: 'string', defaultValue: 'generated', description: 'Control id.' },
  ],
  accessibility: ['Connects label and message to the control.'],
  usageNotes: ['Put one control in each field.'],
}
