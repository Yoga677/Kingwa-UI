import { useContext, useState, type ComponentPropsWithRef } from 'react'
import type { Color } from '../../utils/color.js'
import { cx } from '../../utils/cx.js'
import { AvatarGroupContext, type AvatarSize } from './context.js'
import './Avatar.css'

export type AvatarProps = Omit<ComponentPropsWithRef<'span'>, 'color' | 'onError'> & {
  src?: string
  srcSet?: string
  sizes?: string
  alt?: string
  imgProps?: ComponentPropsWithRef<'img'>
  /** Called when the image fails to load. */
  onError?: () => void
  variant?: 'circular' | 'rounded' | 'square'
  size?: AvatarSize
  color?: Color
  bordered?: boolean
  status?: 'online' | 'offline' | 'away' | 'busy'
}

export function Avatar({
  src,
  srcSet,
  sizes,
  alt,
  imgProps,
  onError,
  variant = 'circular',
  size,
  color = 'neutral',
  bordered = false,
  status,
  className,
  children,
  ...props
}: AvatarProps) {
  const group = useContext(AvatarGroupContext)
  // Remember which image failed, so a new src gets another try.
  const [failed, setFailed] = useState<string>()
  const source = src ?? srcSet
  const showImage = source !== undefined && failed !== source

  return (
    <span
      role={!showImage && alt ? 'img' : undefined}
      aria-label={!showImage && alt ? alt : undefined}
      {...props}
      className={cx(
        'kg-avatar',
        `kg-color-${color}`,
        `kg-avatar--${variant}`,
        `kg-avatar--${size ?? group.size ?? 'md'}`,
        bordered && 'kg-avatar--bordered',
        className,
      )}
    >
      {showImage ? (
        <img
          {...imgProps}
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt ?? ''}
          onError={() => {
            setFailed(source)
            onError?.()
          }}
        />
      ) : (
        (children ?? (alt?.trim().charAt(0).toUpperCase() || <Person />))
      )}
      {status && (
        <span
          className={`kg-avatar__status kg-avatar__status--${status}`}
          role="img"
          aria-label={status}
        />
      )}
    </span>
  )
}

const Person = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="60%">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z" />
  </svg>
)
