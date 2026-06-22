import { forwardRef } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { X } from 'lucide-react';
import { cn } from '@/lib/cn';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 font-medium whitespace-nowrap border',
  {
    variants: {
      variant: {
        neutral: 'bg-surface-sunken text-fg-muted border-border',
        brand: 'bg-primary-50 text-primary-800 border-primary-100',
        accent: 'bg-accent/10 text-[#7a6534] border-accent/30',
        success: 'bg-success-soft text-success border-success/20',
        warning: 'bg-warning-soft text-warning border-warning/20',
        error: 'bg-error-soft text-error border-error/20',
        info: 'bg-info-soft text-info border-info/20',
        outline: 'bg-transparent text-fg-muted border-border-strong',
      },
      size: {
        sm: 'h-5 px-1.5 text-[11px] rounded',
        md: 'h-6 px-2 text-caption rounded-md',
        lg: 'h-7 px-2.5 text-body-sm rounded-md',
      },
    },
    defaultVariants: { variant: 'neutral', size: 'md' },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, size, dot, children, ...props }, ref) => (
    <span ref={ref} className={cn(badgeVariants({ variant, size }), className)} {...props}>
      {dot && <span className="size-1.5 rounded-full bg-current opacity-70" aria-hidden />}
      {children}
    </span>
  ),
);
Badge.displayName = 'Badge';

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  onRemove?: () => void;
  removeLabel?: string;
}

/** Removable tag / filter chip with understated motion. */
export const Tag = forwardRef<HTMLSpanElement, TagProps>(
  ({ className, onRemove, removeLabel = 'Remove', children, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(
        'inline-flex items-center gap-1.5 h-7 pl-2.5 pr-1.5 rounded-md text-body-sm font-medium',
        'bg-surface-sunken text-fg border border-border transition-colors duration-fast',
        onRemove ? '' : 'pr-2.5',
        className,
      )}
      {...props}
    >
      {children}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`${removeLabel} ${typeof children === 'string' ? children : ''}`.trim()}
          className="grid place-items-center size-4 rounded-sm text-fg-subtle hover:bg-neutral-300 hover:text-fg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="size-3" aria-hidden />
        </button>
      )}
    </span>
  ),
);
Tag.displayName = 'Tag';
