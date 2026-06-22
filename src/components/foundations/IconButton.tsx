import { forwardRef } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/cn';

const iconButtonVariants = cva(
  [
    'inline-flex items-center justify-center rounded-md shrink-0',
    'transition-[background-color,color,box-shadow] duration-base ease-standard',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas',
    'disabled:pointer-events-none disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        primary: 'bg-brand text-brand-fg hover:bg-brand-hover shadow-sm',
        secondary: 'bg-surface text-fg border border-border-strong hover:bg-surface-sunken',
        ghost: 'bg-transparent text-fg-muted hover:bg-surface-sunken hover:text-fg',
        destructive: 'bg-transparent text-error hover:bg-error-soft',
      },
      size: {
        sm: 'size-8 [&>svg]:size-4',
        md: 'size-10 [&>svg]:size-[18px]',
        lg: 'size-12 [&>svg]:size-5',
      },
    },
    defaultVariants: { variant: 'ghost', size: 'md' },
  },
);

export interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof iconButtonVariants> {
  /** Required for accessibility — icon-only buttons must be labeled. */
  label: string;
  loading?: boolean;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, variant, size, label, loading, children, disabled, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(iconButtonVariants({ variant, size }), className)}
      {...props}
    >
      {loading ? <Loader2 className="animate-spin" aria-hidden /> : children}
    </button>
  ),
);
IconButton.displayName = 'IconButton';
