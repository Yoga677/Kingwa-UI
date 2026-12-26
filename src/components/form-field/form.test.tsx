import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import { Checkbox } from '../checkbox/Checkbox.js'
import { Input } from '../input/Input.js'
import { Radio } from '../radio-group/Radio.js'
import { RadioGroup } from '../radio-group/RadioGroup.js'
import { Switch } from '../switch/Switch.js'
import { Textarea } from '../textarea/Textarea.js'
import { FormField } from './FormField.js'

it('connects label and error to the input', () => {
  render(
    <FormField label="Email" error="Required">
      <Input />
    </FormField>,
  )
  const input = screen.getByRole('textbox', { name: 'Email' })
  expect(input).toHaveAttribute('aria-invalid', 'true')
  expect(input).toHaveAccessibleDescription('Required')
})

it('toggles the password and counts characters', async () => {
  render(
    <>
      <Input type="password" aria-label="Password" passwordToggle />
      <Textarea aria-label="Bio" showCount maxLength={10} />
    </>,
  )
  await userEvent.click(screen.getByRole('button', { name: 'Show password' }))
  expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'text')
  await userEvent.type(screen.getByRole('textbox', { name: 'Bio' }), 'abc')
  expect(screen.getByText('3/10')).toBeInTheDocument()
})

it('reports changes from checkbox, switch and radio group', async () => {
  const check = vi.fn()
  const toggle = vi.fn()
  const pick = vi.fn()
  render(
    <>
      <Checkbox label="Agree" onCheckedChange={check} />
      <Switch label="Alerts" onCheckedChange={toggle} />
      <RadioGroup label="Plan" onValueChange={pick}>
        <Radio value="free" label="Free" />
        <Radio value="pro" label="Pro" />
      </RadioGroup>
    </>,
  )
  await userEvent.click(screen.getByRole('checkbox', { name: 'Agree' }))
  await userEvent.click(screen.getByRole('switch', { name: 'Alerts' }))
  await userEvent.click(screen.getByRole('radio', { name: 'Pro' }))
  expect(check).toHaveBeenCalledWith(true)
  expect(toggle).toHaveBeenCalledWith(true)
  expect(pick).toHaveBeenCalledWith('pro')
  expect(screen.getByRole('radio', { name: 'Pro' })).toBeChecked()
})
