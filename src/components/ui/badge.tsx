import * as React from 'react'
import { cn } from '@/lib/utils'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'success' | 'warning' | 'destructive'
}

function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  const variants = {
    default: 'bg-primary/20 text-primary border-border',
    secondary: 'bg-secondary/20 text-secondary border-border',
    outline: 'border border-border bg-transparent',
    success: 'bg-success/20 text-cyan-300 border-border',
    warning: 'bg-warning/20 text-amber-300 border-border',
    destructive: 'bg-destructive/20 text-red-300 border-border',
  }
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-medium transition-colors',
        variants[variant],
        className
      )}
      {...props}
    />
  )
}

export { Badge }
