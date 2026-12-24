import type { ComponentPropsWithRef } from 'react'

export type ButtonProps = ComponentPropsWithRef<'button'> & {
  /** Visual style of the button. */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'soft' | 'danger' | 'link'
  /** Height and text size. */
  size?: 'xs' | 'sm' | 'md' | 'lg'
  /** Stretch to the width of the container. */
  fullWidth?: boolean
}
