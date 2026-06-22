import { forwardRef } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import { buttonVariants } from './Button';

const textLinkVariants = cva(
  'inline-flex items-center gap-1 underline-offset-4 transition-colors duration-fast ease-standard focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm',
  {
    variants: {
      variant: {
        default: 'text-brand hover:text-brand-hover hover:underline',
        subtle: 'text-fg-muted hover:text-fg hover:underline',
        accent: 'text-accent hover:underline',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

export interface TextLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof textLinkVariants> {
  external?: boolean;
}

/** Inline editorial text link. */
export const TextLink = forwardRef<HTMLAnchorElement, TextLinkProps>(
  ({ className, variant, external, children, ...props }, ref) => (
    <a
      ref={ref}
      className={cn(textLinkVariants({ variant }), className)}
      {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
      {...props}
    >
      {children}
      {external && <ArrowUpRight className="size-3.5" aria-hidden />}
    </a>
  ),
);
TextLink.displayName = 'TextLink';

export interface LinkButtonProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof buttonVariants> {
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
}

/** An anchor styled as a button — for navigation that looks like an action. */
export const LinkButton = forwardRef<HTMLAnchorElement, LinkButtonProps>(
  ({ className, variant, size, fullWidth, leadingIcon, trailingIcon, children, ...props }, ref) => (
    <a
      ref={ref}
      className={cn(buttonVariants({ variant, size, fullWidth }), className)}
      {...props}
    >
      {leadingIcon && <span className="shrink-0 [&>svg]:size-4">{leadingIcon}</span>}
      {children}
      {trailingIcon && <span className="shrink-0 [&>svg]:size-4">{trailingIcon}</span>}
    </a>
  ),
);
LinkButton.displayName = 'LinkButton';
