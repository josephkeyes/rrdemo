import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/cn';
import { IconButton } from '../foundations/IconButton';

const contentVariants = cva(
  [
    'fixed left-1/2 top-1/2 z-[1200] -translate-x-1/2 -translate-y-1/2',
    'flex max-h-[90vh] w-[calc(100vw-2rem)] flex-col rounded-lg bg-surface shadow-xl border border-border',
    'focus:outline-none',
    'data-[state=open]:animate-slide-up-fade',
  ],
  {
    variants: {
      size: {
        sm: 'max-w-md',
        md: 'max-w-lg',
        lg: 'max-w-2xl',
        xl: 'max-w-4xl',
      },
    },
    defaultVariants: { size: 'md' },
  },
);

export interface ModalProps extends VariantProps<typeof contentVariants> {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

export function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  size,
  className,
}: ModalProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[1100] bg-[var(--color-scrim)] backdrop-blur-[1px] data-[state=open]:animate-fade-in" />
        <Dialog.Content className={cn(contentVariants({ size }), className)}>
          <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-5">
            <div className="space-y-1">
              <Dialog.Title className="text-h4 font-semibold text-fg">{title}</Dialog.Title>
              {description && (
                <Dialog.Description className="text-body-sm text-fg-muted">
                  {description}
                </Dialog.Description>
              )}
            </div>
            <Dialog.Close asChild>
              <IconButton label="Close dialog" size="sm" variant="ghost">
                <X />
              </IconButton>
            </Dialog.Close>
          </div>
          {children && (
            <div className="flex-1 overflow-y-auto scrollbar-thin px-6 py-5">{children}</div>
          )}
          {footer && (
            <div className="flex items-center justify-end gap-3 border-t border-border bg-surface-sunken/40 px-6 py-4">
              {footer}
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export const ModalRoot = Dialog.Root;
export const ModalTrigger = Dialog.Trigger;
export const ModalClose = Dialog.Close;
