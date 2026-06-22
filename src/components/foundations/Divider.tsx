import * as Separator from '@radix-ui/react-separator';
import { cn } from '@/lib/cn';

export interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  className?: string;
  /** Optional centered label, e.g. "OR" or a section title. */
  label?: string;
}

export function Divider({ orientation = 'horizontal', className, label }: DividerProps) {
  if (label && orientation === 'horizontal') {
    return (
      <div className={cn('flex items-center gap-3', className)} role="separator" aria-label={label}>
        <span className="h-px flex-1 bg-border" />
        <span className="text-eyebrow text-fg-subtle">{label}</span>
        <span className="h-px flex-1 bg-border" />
      </div>
    );
  }
  return (
    <Separator.Root
      orientation={orientation}
      decorative
      className={cn(
        'bg-border shrink-0',
        orientation === 'horizontal' ? 'h-px w-full' : 'w-px self-stretch',
        className,
      )}
    />
  );
}
