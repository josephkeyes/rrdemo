import * as RadixPopover from '@radix-ui/react-popover';
import { cn } from '@/lib/cn';

export const PopoverRoot = RadixPopover.Root;
export const PopoverTrigger = RadixPopover.Trigger;
export const PopoverAnchor = RadixPopover.Anchor;
export const PopoverClose = RadixPopover.Close;

export interface PopoverContentProps
  extends React.ComponentPropsWithoutRef<typeof RadixPopover.Content> {}

export function PopoverContent({ className, align = 'start', sideOffset = 6, ...props }: PopoverContentProps) {
  return (
    <RadixPopover.Portal>
      <RadixPopover.Content
        align={align}
        sideOffset={sideOffset}
        className={cn(
          'z-[1300] min-w-[12rem] rounded-lg border border-border bg-surface-raised p-1 shadow-lg',
          'focus:outline-none data-[state=open]:animate-slide-up-fade',
          className,
        )}
        {...props}
      />
    </RadixPopover.Portal>
  );
}

/** Convenience wrapper for simple trigger + content popovers. */
export interface PopoverProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  align?: 'start' | 'center' | 'end';
  side?: 'top' | 'right' | 'bottom' | 'left';
  className?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function Popover({ trigger, children, align, side, className, open, onOpenChange }: PopoverProps) {
  return (
    <PopoverRoot open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>
      <PopoverContent align={align} side={side} className={className}>
        {children}
      </PopoverContent>
    </PopoverRoot>
  );
}
