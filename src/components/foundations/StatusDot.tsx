import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/cn';

const dotVariants = cva('inline-block rounded-full shrink-0', {
  variants: {
    status: {
      success: 'bg-success',
      warning: 'bg-warning',
      error: 'bg-error',
      info: 'bg-info',
      neutral: 'bg-neutral-400',
      brand: 'bg-brand',
    },
    size: {
      sm: 'size-1.5',
      md: 'size-2',
      lg: 'size-2.5',
    },
  },
  defaultVariants: { status: 'neutral', size: 'md' },
});

export interface StatusDotProps extends VariantProps<typeof dotVariants> {
  label?: string;
  pulse?: boolean;
  className?: string;
}

export function StatusDot({ status, size, label, pulse, className }: StatusDotProps) {
  const dot = (
    <span className="relative inline-flex">
      {pulse && (
        <span
          className={cn(dotVariants({ status, size }), 'absolute inset-0 animate-ping opacity-60')}
          aria-hidden
        />
      )}
      <span className={cn(dotVariants({ status, size }), className)} />
    </span>
  );
  if (!label) return dot;
  return (
    <span className="inline-flex items-center gap-2 text-body-sm text-fg-muted">
      {dot}
      {label}
    </span>
  );
}
