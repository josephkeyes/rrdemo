import * as RadixProgress from '@radix-ui/react-progress';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/cn';

const indicatorVariants = cva('h-full transition-[width] duration-slow ease-entrance rounded-pill', {
  variants: {
    tone: {
      brand: 'bg-brand',
      accent: 'bg-accent',
      success: 'bg-success',
      warning: 'bg-warning',
      error: 'bg-error',
    },
  },
  defaultVariants: { tone: 'brand' },
});

export interface ProgressBarProps extends VariantProps<typeof indicatorVariants> {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

export function ProgressBar({
  value,
  max = 100,
  tone,
  label,
  showValue,
  size = 'md',
  className,
}: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className={cn('w-full', className)}>
      {(label || showValue) && (
        <div className="mb-1.5 flex items-center justify-between">
          {label && <span className="text-body-sm font-medium text-fg-muted">{label}</span>}
          {showValue && (
            <span className="text-body-sm tabular-nums text-fg-subtle">{Math.round(pct)}%</span>
          )}
        </div>
      )}
      <RadixProgress.Root
        value={value}
        max={max}
        className={cn(
          'relative w-full overflow-hidden rounded-pill bg-surface-sunken',
          size === 'sm' ? 'h-1.5' : 'h-2.5',
        )}
      >
        <RadixProgress.Indicator
          className={cn(indicatorVariants({ tone }))}
          style={{ width: `${pct}%` }}
        />
      </RadixProgress.Root>
    </div>
  );
}
