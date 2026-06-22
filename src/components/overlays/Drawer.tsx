import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/cn';
import { IconButton } from '../foundations/IconButton';

const panelVariants = cva(
  [
    'fixed z-[1200] flex flex-col bg-surface shadow-xl border-border focus:outline-none',
  ],
  {
    variants: {
      side: {
        right:
          'inset-y-0 right-0 h-full border-l data-[state=open]:animate-slide-in-right',
        left: 'inset-y-0 left-0 h-full border-r data-[state=open]:animate-slide-in-left',
        bottom: 'inset-x-0 bottom-0 w-full border-t rounded-t-xl data-[state=open]:animate-slide-up-fade',
      },
      size: {
        sm: '',
        md: '',
        lg: '',
        xl: '',
      },
    },
    compoundVariants: [
      { side: 'right', size: 'sm', className: 'w-[22rem] max-w-[90vw]' },
      { side: 'right', size: 'md', className: 'w-[28rem] max-w-[90vw]' },
      { side: 'right', size: 'lg', className: 'w-[36rem] max-w-[95vw]' },
      { side: 'right', size: 'xl', className: 'w-[48rem] max-w-[95vw]' },
      { side: 'left', size: 'sm', className: 'w-[22rem] max-w-[90vw]' },
      { side: 'left', size: 'md', className: 'w-[28rem] max-w-[90vw]' },
      { side: 'left', size: 'lg', className: 'w-[36rem] max-w-[95vw]' },
      { side: 'bottom', size: 'md', className: 'max-h-[85vh]' },
    ],
    defaultVariants: { side: 'right', size: 'md' },
  },
);

export interface DrawerProps extends VariantProps<typeof panelVariants> {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

/** Slide-over panel — used for filters, detail peeks, and side workflows. */
export function Drawer({
  open,
  onOpenChange,
  side,
  size,
  title,
  description,
  children,
  footer,
  className,
}: DrawerProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[1100] bg-[var(--color-scrim)] data-[state=open]:animate-fade-in" />
        <Dialog.Content className={cn(panelVariants({ side, size }), className)}>
          {(title || description) && (
            <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-5">
              <div className="space-y-1">
                {title && (
                  <Dialog.Title className="text-h4 font-semibold text-fg">{title}</Dialog.Title>
                )}
                {description && (
                  <Dialog.Description className="text-body-sm text-fg-muted">
                    {description}
                  </Dialog.Description>
                )}
              </div>
              <Dialog.Close asChild>
                <IconButton label="Close panel" size="sm" variant="ghost">
                  <X />
                </IconButton>
              </Dialog.Close>
            </div>
          )}
          <div className="flex-1 overflow-y-auto scrollbar-thin px-6 py-5">{children}</div>
          {footer && (
            <div className="flex items-center justify-end gap-3 border-t border-border px-6 py-4">
              {footer}
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export { Drawer as SlideOver };
