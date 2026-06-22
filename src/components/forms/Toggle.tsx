import { forwardRef } from 'react';
import * as RadixToggle from '@radix-ui/react-toggle';
import { cn } from '@/lib/cn';

export interface ToggleProps extends React.ComponentPropsWithoutRef<typeof RadixToggle.Root> {
  size?: 'sm' | 'md';
}

/** A pressable toggle button (e.g. bold/italic, list density). */
export const Toggle = forwardRef<HTMLButtonElement, ToggleProps>(
  ({ className, size = 'md', ...props }, ref) => (
    <RadixToggle.Root
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-md border border-border-strong bg-surface text-fg-muted transition-colors',
        'hover:bg-surface-sunken focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        'data-[state=on]:border-brand data-[state=on]:bg-primary-50 data-[state=on]:text-brand',
        'disabled:pointer-events-none disabled:opacity-50',
        size === 'sm' ? 'h-8 px-2.5 text-body-sm' : 'h-10 px-3 text-body-sm',
        className,
      )}
      {...props}
    />
  ),
);
Toggle.displayName = 'Toggle';

export interface SegmentedOption<T extends string> {
  value: T;
  label: React.ReactNode;
  icon?: React.ReactNode;
}

export interface SegmentedControlProps<T extends string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  size?: 'sm' | 'md';
  className?: string;
  'aria-label'?: string;
}

/** A compact segmented control for view switching (table/board, density, etc.). */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  size = 'md',
  className,
  'aria-label': ariaLabel,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn(
        'inline-flex items-center gap-0.5 rounded-md border border-border bg-surface-sunken p-0.5',
        className,
      )}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-[6px] font-medium transition-colors [&>svg]:size-4',
              size === 'sm' ? 'h-7 px-2.5 text-caption' : 'h-8 px-3 text-body-sm',
              active
                ? 'bg-surface text-fg shadow-sm'
                : 'text-fg-muted hover:text-fg',
            )}
          >
            {opt.icon}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
