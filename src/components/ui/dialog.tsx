import * as React from 'react'
import { cn } from '@/lib/utils'

interface DialogContextValue {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const DialogContext = React.createContext<DialogContextValue | null>(null)

function useDialog() {
  const ctx = React.useContext(DialogContext)
  if (!ctx) throw new Error('Dialog components must be used within Dialog')
  return ctx
}

export interface DialogProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  children: React.ReactNode
}

export function Dialog({ open = false, onOpenChange, children }: DialogProps) {
  const [internalOpen, setInternalOpen] = React.useState(false)
  const isControlled = onOpenChange !== undefined
  const isOpen = isControlled ? open : internalOpen
  const setIsOpen = isControlled ? onOpenChange! : setInternalOpen

  const value: DialogContextValue = React.useMemo(
    () => ({ open: isOpen, onOpenChange: setIsOpen }),
    [isOpen, setIsOpen]
  )

  return (
    <DialogContext.Provider value={value}>
      {children}
    </DialogContext.Provider>
  )
}

export interface DialogTriggerProps {
  asChild?: boolean
  children: React.ReactNode
  className?: string
}

export function DialogTrigger({ asChild, children, className }: DialogTriggerProps) {
  const { onOpenChange } = useDialog()
  if (asChild && React.isValidElement(children)) {
    const child = children as React.ReactElement<{ onClick?: () => void; className?: string }>
    return React.cloneElement(child, {
      onClick: () => onOpenChange(true),
      ...(className != null && { className }),
    })
  }
  return (
    <button type="button" onClick={() => onOpenChange(true)} className={className}>
      {children}
    </button>
  )
}

export interface DialogContentProps extends React.HTMLAttributes<HTMLDivElement> {
  onClose?: () => void
  /** Optional ref for the underlying dialog element */
  ref?: React.Ref<HTMLDialogElement>
}

const DialogContent = React.forwardRef<HTMLDialogElement, DialogContentProps>(
  ({ className, children, onClose, ...props }, ref) => {
    const { open, onOpenChange } = useDialog()
    const dialogRef = React.useRef<HTMLDialogElement>(null)
    const mergedRef = (node: HTMLDialogElement | null) => {
      (dialogRef as React.MutableRefObject<HTMLDialogElement | null>).current = node
      if (typeof ref === 'function') ref(node)
      else if (ref) (ref as React.MutableRefObject<HTMLDialogElement | null>).current = node
    }

    React.useEffect(() => {
      const el = dialogRef.current
      if (!el) return
      if (open) {
        el.showModal()
        document.body.style.overflow = 'hidden'
      } else {
        el.close()
        document.body.style.overflow = ''
      }
      return () => {
        document.body.style.overflow = ''
      }
    }, [open])

    const handleClose = () => {
      onOpenChange(false)
      onClose?.()
    }

    const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
      if (e.target === e.currentTarget) handleClose()
    }

    return (
      <dialog
        ref={mergedRef}
        onClick={handleBackdropClick}
        onCancel={handleClose}
        className={cn(
          'fixed inset-0 z-50 flex items-center justify-center p-4 outline-none',
          'backdrop:bg-black/50 backdrop:backdrop-blur-sm',
          'data-[open]:animate-fade-in',
          className
        )}
        {...(props as React.DialogHTMLAttributes<HTMLDialogElement>)}
      >
        <div
          role="document"
          className={cn(
            'relative max-h-[90vh] w-full max-w-lg overflow-auto rounded-card-lg border border-border bg-card p-6 shadow-card',
            'animate-fade-in-up'
          )}
          onClick={(e) => e.stopPropagation()}
        >
          {children}
        </div>
      </dialog>
    )
  }
)
DialogContent.displayName = 'DialogContent'

export interface DialogHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export function DialogHeader({ className, ...props }: DialogHeaderProps) {
  return <div className={cn('flex flex-col gap-1.5 text-center sm:text-left', className)} {...props} />
}

export interface DialogFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

export function DialogFooter({ className, ...props }: DialogFooterProps) {
  return (
    <div
      className={cn('flex flex-col-reverse gap-2 sm:flex-row sm:justify-end mt-6', className)}
      {...props}
    />
  )
}

export interface DialogTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export function DialogTitle({ className, ...props }: DialogTitleProps) {
  return <h2 className={cn('text-lg font-semibold leading-none tracking-tight', className)} {...props} />
}

export interface DialogDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  return <p className={cn('text-sm text-muted-foreground', className)} {...props} />
}

export { DialogContent }
