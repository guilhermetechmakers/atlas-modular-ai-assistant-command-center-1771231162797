import * as React from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive'
  size?: 'default' | 'sm' | 'lg' | 'icon'
  isLoading?: boolean
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', isLoading, asChild, children, disabled, ...props }, ref) => {
    const base =
      'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]'
    const variants = {
      default:
        'bg-primary text-primary-foreground shadow hover:bg-primary/90 hover:shadow-glow-primary hover:scale-[1.02]',
      secondary:
        'bg-secondary text-secondary-foreground hover:bg-secondary/90 hover:shadow-glow-cyan hover:scale-[1.02]',
      outline:
        'border border-border bg-transparent hover:bg-muted hover:border-primary/50 hover:scale-[1.02]',
      ghost: 'hover:bg-muted hover:scale-[1.02]',
      destructive: 'bg-destructive text-white hover:bg-destructive/90 hover:scale-[1.02]',
    }
    const sizes = {
      default: 'h-10 min-h-[40px] px-4 py-2 text-sm',
      sm: 'h-8 min-h-[32px] px-3 text-xs',
      lg: 'h-12 min-h-[44px] px-6 text-base',
      icon: 'h-10 w-10 min-h-[40px] min-w-[40px]',
    }
    const compClass = cn(base, variants[variant], sizes[size], className)
    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(children as React.ReactElement<{ className?: string; ref?: React.Ref<unknown> }>, {
        className: cn((children as React.ReactElement<{ className?: string }>).props.className, compClass),
        ref,
      })
    }
    return (
      <button
        ref={ref}
        className={compClass}
        disabled={disabled ?? isLoading}
        {...props}
      >
        {isLoading ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            <span className="sr-only">Loading</span>
          </>
        ) : (
          children
        )}
      </button>
    )
  }
)
Button.displayName = 'Button'

export { Button }
