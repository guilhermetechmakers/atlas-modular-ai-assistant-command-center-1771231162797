import * as React from 'react'
import { cn } from '@/lib/utils'

interface SheetContextValue {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const SheetContext = React.createContext<SheetContextValue | null>(null)

function useSheet() {
  const ctx = React.useContext(SheetContext)
  if (!ctx) throw new Error('Sheet components must be used within Sheet')
  return ctx
}

interface SheetProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  children: React.ReactNode
}

function Sheet({ open = false, onOpenChange, children }: SheetProps) {
  const [openState, setOpenState] = React.useState(open)
  const isControlled = open !== undefined && onOpenChange !== undefined
  const isOpen = isControlled ? open : openState
  const setIsOpen = isControlled ? onOpenChange! : setOpenState
  return (
    <SheetContext.Provider value={{ open: isOpen, onOpenChange: setIsOpen }}>
      {children}
    </SheetContext.Provider>
  )
}

interface SheetTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
}

function SheetTrigger({ children, onClick, ...props }: SheetTriggerProps) {
  const { onOpenChange } = useSheet()
  return (
    <button
      type="button"
      onClick={(e) => {
        onClick?.(e)
        onOpenChange(true)
      }}
      {...props}
    >
      {children}
    </button>
  )
}

interface SheetContentProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: 'left' | 'right'
}

const SheetContent = React.forwardRef<HTMLDivElement, SheetContentProps>(
  ({ className, side = 'left', children, ...props }, ref) => {
    const { open, onOpenChange } = useSheet()
    return (
      <>
        {open && (
          <div
            className="fixed inset-0 z-40 bg-black/50 transition-opacity"
            aria-hidden
            onClick={() => onOpenChange(false)}
          />
        )}
        <div
          ref={ref}
          className={cn(
            'fixed inset-y-0 z-50 w-full max-w-sm bg-card border-border border-r shadow-card transition-transform duration-300 ease-out',
            side === 'left' ? 'left-0' : 'right-0',
            open ? 'translate-x-0' : side === 'left' ? '-translate-x-full' : 'translate-x-full',
            className
          )}
          {...props}
        >
          {children}
        </div>
      </>
    )
  }
)
SheetContent.displayName = 'SheetContent'

export { Sheet, SheetTrigger, SheetContent }
