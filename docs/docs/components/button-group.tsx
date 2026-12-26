import { ButtonGroup, Button } from 'kigwa-ui'

import { example } from '../makeExample'
import type { ComponentDoc } from '../types'
import { row } from './row'

export const buttonGroupDoc: ComponentDoc = {
  slug: 'button-group',
  title: 'ButtonGroup',
  description: 'Related buttons grouped together.',
  importStatement: "import { ButtonGroup, Button } from 'kigwa-ui';",
  examples: [
    example(
      'Variants',
      '<ButtonGroup aria-label="Actions" variant="primary"><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>\n<ButtonGroup aria-label="Actions" variant="secondary"><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>\n<ButtonGroup aria-label="Actions" variant="outline"><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>\n<ButtonGroup aria-label="Actions" variant="soft"><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>',
      () =>
        row(
          <ButtonGroup aria-label="Actions" variant="primary">
            <Button>One</Button>
            <Button>Two</Button>
            <Button>Three</Button>
          </ButtonGroup>,
          <ButtonGroup aria-label="Actions" variant="secondary">
            <Button>One</Button>
            <Button>Two</Button>
            <Button>Three</Button>
          </ButtonGroup>,
          <ButtonGroup aria-label="Actions" variant="outline">
            <Button>One</Button>
            <Button>Two</Button>
            <Button>Three</Button>
          </ButtonGroup>,
          <ButtonGroup aria-label="Actions" variant="soft">
            <Button>One</Button>
            <Button>Two</Button>
            <Button>Three</Button>
          </ButtonGroup>,
        ),
      [
        example(
          'Primary',
          '<ButtonGroup aria-label="Actions" variant="primary"><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>',
          () => (
            <ButtonGroup aria-label="Actions" variant="primary">
              <Button>One</Button>
              <Button>Two</Button>
              <Button>Three</Button>
            </ButtonGroup>
          ),
        ),
        example(
          'Secondary',
          '<ButtonGroup aria-label="Actions" variant="secondary"><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>',
          () => (
            <ButtonGroup aria-label="Actions" variant="secondary">
              <Button>One</Button>
              <Button>Two</Button>
              <Button>Three</Button>
            </ButtonGroup>
          ),
        ),
        example(
          'Outline',
          '<ButtonGroup aria-label="Actions" variant="outline"><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>',
          () => (
            <ButtonGroup aria-label="Actions" variant="outline">
              <Button>One</Button>
              <Button>Two</Button>
              <Button>Three</Button>
            </ButtonGroup>
          ),
        ),
        example(
          'Soft',
          '<ButtonGroup aria-label="Actions" variant="soft"><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>',
          () => (
            <ButtonGroup aria-label="Actions" variant="soft">
              <Button>One</Button>
              <Button>Two</Button>
              <Button>Three</Button>
            </ButtonGroup>
          ),
        ),
      ],
    ),
    example(
      'Sizes',
      '<ButtonGroup aria-label="Actions" size="xs" variant="outline"><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>\n<ButtonGroup aria-label="Actions" size="sm" variant="outline"><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>\n<ButtonGroup aria-label="Actions" size="md" variant="outline"><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>\n<ButtonGroup aria-label="Actions" size="lg" variant="outline"><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>',
      () =>
        row(
          <ButtonGroup aria-label="Actions" size="xs" variant="outline">
            <Button>One</Button>
            <Button>Two</Button>
            <Button>Three</Button>
          </ButtonGroup>,
          <ButtonGroup aria-label="Actions" size="sm" variant="outline">
            <Button>One</Button>
            <Button>Two</Button>
            <Button>Three</Button>
          </ButtonGroup>,
          <ButtonGroup aria-label="Actions" size="md" variant="outline">
            <Button>One</Button>
            <Button>Two</Button>
            <Button>Three</Button>
          </ButtonGroup>,
          <ButtonGroup aria-label="Actions" size="lg" variant="outline">
            <Button>One</Button>
            <Button>Two</Button>
            <Button>Three</Button>
          </ButtonGroup>,
        ),
      [
        example(
          'XS',
          '<ButtonGroup aria-label="Actions" size="xs" variant="outline"><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>',
          () => (
            <ButtonGroup aria-label="Actions" size="xs" variant="outline">
              <Button>One</Button>
              <Button>Two</Button>
              <Button>Three</Button>
            </ButtonGroup>
          ),
        ),
        example(
          'SM',
          '<ButtonGroup aria-label="Actions" size="sm" variant="outline"><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>',
          () => (
            <ButtonGroup aria-label="Actions" size="sm" variant="outline">
              <Button>One</Button>
              <Button>Two</Button>
              <Button>Three</Button>
            </ButtonGroup>
          ),
        ),
        example(
          'MD',
          '<ButtonGroup aria-label="Actions" size="md" variant="outline"><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>',
          () => (
            <ButtonGroup aria-label="Actions" size="md" variant="outline">
              <Button>One</Button>
              <Button>Two</Button>
              <Button>Three</Button>
            </ButtonGroup>
          ),
        ),
        example(
          'LG',
          '<ButtonGroup aria-label="Actions" size="lg" variant="outline"><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>',
          () => (
            <ButtonGroup aria-label="Actions" size="lg" variant="outline">
              <Button>One</Button>
              <Button>Two</Button>
              <Button>Three</Button>
            </ButtonGroup>
          ),
        ),
      ],
    ),
    example(
      'Orientation',
      '<ButtonGroup aria-label="Actions" variant="outline"><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>\n<ButtonGroup aria-label="Actions" variant="outline" orientation="vertical"><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>',
      () =>
        row(
          <ButtonGroup aria-label="Actions" variant="outline">
            <Button>One</Button>
            <Button>Two</Button>
            <Button>Three</Button>
          </ButtonGroup>,
          <ButtonGroup aria-label="Actions" variant="outline" orientation="vertical">
            <Button>One</Button>
            <Button>Two</Button>
            <Button>Three</Button>
          </ButtonGroup>,
        ),
      [
        example(
          'Horizontal',
          '<ButtonGroup aria-label="Actions" variant="outline"><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>',
          () => (
            <ButtonGroup aria-label="Actions" variant="outline">
              <Button>One</Button>
              <Button>Two</Button>
              <Button>Three</Button>
            </ButtonGroup>
          ),
        ),
        example(
          'Vertical',
          '<ButtonGroup aria-label="Actions" variant="outline" orientation="vertical"><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>',
          () => (
            <ButtonGroup aria-label="Actions" variant="outline" orientation="vertical">
              <Button>One</Button>
              <Button>Two</Button>
              <Button>Three</Button>
            </ButtonGroup>
          ),
        ),
      ],
    ),
    example(
      'Layout',
      '<ButtonGroup aria-label="Actions" attached={false}><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>\n<ButtonGroup aria-label="Actions" divided><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>',
      () =>
        row(
          <ButtonGroup aria-label="Actions" attached={false}>
            <Button>One</Button>
            <Button>Two</Button>
            <Button>Three</Button>
          </ButtonGroup>,
          <ButtonGroup aria-label="Actions" divided>
            <Button>One</Button>
            <Button>Two</Button>
            <Button>Three</Button>
          </ButtonGroup>,
        ),
      [
        example(
          'Detached',
          '<ButtonGroup aria-label="Actions" attached={false}><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>',
          () => (
            <ButtonGroup aria-label="Actions" attached={false}>
              <Button>One</Button>
              <Button>Two</Button>
              <Button>Three</Button>
            </ButtonGroup>
          ),
        ),
        example(
          'Divided',
          '<ButtonGroup aria-label="Actions" divided><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>',
          () => (
            <ButtonGroup aria-label="Actions" divided>
              <Button>One</Button>
              <Button>Two</Button>
              <Button>Three</Button>
            </ButtonGroup>
          ),
        ),
      ],
    ),
    example(
      'Full width',
      '<ButtonGroup aria-label="Actions" justified variant="outline"><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>',
      () => (
        <div style={{ width: '100%' }}>
          <ButtonGroup aria-label="Actions" justified variant="outline">
            <Button>One</Button>
            <Button>Two</Button>
            <Button>Three</Button>
          </ButtonGroup>
        </div>
      ),
    ),
    example(
      'Disabled',
      '<ButtonGroup aria-label="Actions" disabled><Button>One</Button><Button>Two</Button><Button>Three</Button></ButtonGroup>',
      () => (
        <ButtonGroup aria-label="Actions" disabled>
          <Button>One</Button>
          <Button>Two</Button>
          <Button>Three</Button>
        </ButtonGroup>
      ),
    ),
  ],
  props: [
    { name: 'variant', type: 'Button variant', description: 'Default for all buttons.' },
    { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", description: 'Default size.' },
    {
      name: 'disabled',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Disable all buttons.',
    },
    {
      name: 'orientation',
      type: "'horizontal' | 'vertical'",
      defaultValue: "'horizontal'",
      description: 'Direction.',
    },
    {
      name: 'attached',
      type: 'boolean',
      defaultValue: 'true',
      description: 'Join the buttons.',
    },
    {
      name: 'divided',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Line between buttons.',
    },
    {
      name: 'fullWidth',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Fill the container.',
    },
    {
      name: 'justified',
      type: 'boolean',
      defaultValue: 'false',
      description: 'Equal widths.',
    },
  ],
  accessibility: ['Give the group an aria-label.'],
  usageNotes: ['Group only related actions.'],
}
