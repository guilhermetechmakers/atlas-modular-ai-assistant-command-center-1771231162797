import * as React from 'react'
import { cn } from '@/lib/utils'

function getInitials(displayName: string, email: string): string {
  if (displayName?.trim()) {
    const parts = displayName.trim().split(/\s+/)
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    }
    return displayName.slice(0, 2).toUpperCase()
  }
  if (email?.trim()) {
    const local = email.split('@')[0]
    return local.slice(0, 2).toUpperCase()
  }
  return '?'
}

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string | null
  alt?: string
  displayName?: string
  email?: string
  fallback?: React.ReactNode
}

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  (
    {
      className,
      src,
      alt,
      displayName = '',
      email = '',
      fallback,
      ...props
    },
    ref
  ) => {
    const [imgError, setImgError] = React.useState(false)
    const showImg = (src != null && src !== '') && !imgError
    const initials = getInitials(displayName, email)

    return (
      <div
        ref={ref}
        className={cn(
          'relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted text-sm font-medium text-muted-foreground',
          'ring-2 ring-border',
          className
        )}
        {...props}
      >
        {showImg ? (
          <img
            src={src}
            alt={alt ?? (displayName || 'Avatar')}
            className="h-full w-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <span className="select-none" aria-hidden>
            {fallback ?? initials}
          </span>
        )}
      </div>
    )
  }
)
Avatar.displayName = 'Avatar'

export { Avatar }
