import { forwardRef } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/cn';

export const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium',
    'transition-[background-color,border-color,color,box-shadow,transform] duration-base ease-standard',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-canvas',
    'disabled:pointer-events-none disabled:opacity-50 select-none',
  ],
  {
    variants: {
      variant: {
        primary:
          'bg-brand text-brand-fg shadow-sm hover:bg-brand-hover active:bg-brand-active',
        secondary:
          'bg-surface text-fg border border-border-strong shadow-sm hover:bg-surface-sunken active:bg-neutral-200',
        tertiary:
          'bg-transparent text-brand hover:bg-primary-50 active:bg-primary-100',
        ghost:
          'bg-transparent text-fg-muted hover:bg-surface-sunken hover:text-fg active:bg-neutral-200',
        destructive:
          'bg-error text-white shadow-sm hover:brightness-110 active:brightness-95',
        'accent-outline':
          'bg-transparent text-fg border border-accent hover:bg-accent/10 active:bg-accent/20',
      },
      size: {
        sm: 'h-8 px-3 text-body-sm rounded-md',
        md: 'h-10 px-4 text-body-sm rounded-md',
        lg: 'h-12 px-6 text-body rounded-md',
        xl: 'h-14 px-8 text-body-lg rounded-lg',
      },
      fullWidth: { true: 'w-full', false: '' },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      fullWidth: false,
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, fullWidth, loading, leadingIcon, trailingIcon, children, disabled, ...props },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, fullWidth }), className)}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {loading ? (
          <Loader2 className="size-4 animate-spin" aria-hidden />
        ) : (
          leadingIcon && <span className="shrink-0 [&>svg]:size-4">{leadingIcon}</span>
        )}
        {children}
        {!loading && trailingIcon && (
          <span className="shrink-0 [&>svg]:size-4">{trailingIcon}</span>
        )}
      </button>
    );
  },
);
Button.displayName = 'Button';
