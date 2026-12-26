import { Children, type ComponentPropsWithRef, type ReactNode } from 'react'
import { cx } from '../../utils/cx.js'
import { Avatar } from './Avatar.js'
import { AvatarGroupContext, type AvatarSize } from './context.js'

export type AvatarGroupProps = ComponentPropsWithRef<'div'> & {
  size?: AvatarSize
  /** Overlap the avatars. */
  stack?: boolean
  /** Gap in pixels when stack is false, overlap when true. */
  spacing?: number
  /** Most items to show, including the "+n" avatar. */
  max?: number
  /** Real total, if you pass only some of the avatars. */
  total?: number
  renderSurplus?: (surplus: number) => ReactNode
}

export function AvatarGroup({
  size,
  stack = true,
  spacing = 8,
  max = 5,
  total,
  renderSurplus,
  className,
  style,
  children,
  ...props
}: AvatarGroupProps) {
  const items = Children.toArray(children)
  const count = total ?? items.length
  const shown = count > max ? items.slice(0, Math.max(max - 1, 1)) : items
  const surplus = count - shown.length

  return (
    <AvatarGroupContext value={{ size }}>
      <div
        role="group"
        {...props}
        className={cx('kg-avatar-group', stack && 'kg-avatar-group--stack', className)}
        style={{ ['--kg-avatar-gap' as string]: `${spacing}px`, ...style }}
      >
        {shown}
        {surplus > 0 && (
          <Avatar alt={`${surplus} more`}>
            {renderSurplus?.(surplus) ?? `+${surplus}`}
          </Avatar>
        )}
      </div>
    </AvatarGroupContext>
  )
}
