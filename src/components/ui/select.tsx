import * as React from 'react'
import { cn } from '@/lib/utils'
import { ChevronDown } from 'lucide-react'

export interface SelectOption<T extends string = string> {
  value: T
  label: string
}

export interface SelectProps<T extends string = string>
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange' | 'value'> {
  value?: T
  onValueChange?: (value: T) => void
  options: SelectOption<T>[]
  placeholder?: string
}

function SelectInner<T extends string = string>(
  {
    className,
    value,
    onValueChange,
    options,
    placeholder = 'Select...',
    disabled,
    ...props
  }: SelectProps<T>,
  ref: React.Ref<HTMLSelectElement>
) {
  return (
    <div className="relative">
      <select
        ref={ref}
        value={value ?? ''}
        onChange={(e) => {
          const v = e.target.value as T
          if (v) onValueChange?.(v)
        }}
        disabled={disabled}
        className={cn(
          'flex h-10 w-full appearance-none rounded-lg border border-border bg-muted px-3 py-2 pr-9 text-sm text-foreground transition-colors',
          'placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20',
          'disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden
      />
    </div>
  )
}

export const Select = React.forwardRef(SelectInner) as <T extends string = string>(
  props: SelectProps<T> & { ref?: React.Ref<HTMLSelectElement> }
) => React.ReactElement
