import { forwardRef } from 'react';
import * as RadixAvatar from '@radix-ui/react-avatar';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/cn';
import { getInitials } from '@/lib/format';

const avatarVariants = cva(
  'relative inline-flex shrink-0 items-center justify-center overflow-hidden select-none font-medium',
  {
    variants: {
      size: {
        xs: 'size-6 text-[10px]',
        sm: 'size-8 text-caption',
        md: 'size-10 text-body-sm',
        lg: 'size-12 text-body',
        xl: 'size-16 text-h4',
        '2xl': 'size-24 text-h2',
      },
      shape: {
        circle: 'rounded-pill',
        square: 'rounded-md',
      },
    },
    defaultVariants: { size: 'md', shape: 'circle' },
  },
);

export interface AvatarProps extends VariantProps<typeof avatarVariants> {
  name: string;
  src?: string;
  className?: string;
  /** Renders a subtle status dot in the corner. */
  status?: 'online' | 'away' | 'offline';
}

const statusColor: Record<string, string> = {
  online: 'bg-success',
  away: 'bg-warning',
  offline: 'bg-neutral-400',
};

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(
  ({ name, src, size, shape, status, className }, ref) => (
    <span ref={ref} className="relative inline-flex">
      <RadixAvatar.Root className={cn(avatarVariants({ size, shape }), className)}>
        {src && (
          <RadixAvatar.Image
            src={src}
            alt={name}
            className="size-full object-cover"
          />
        )}
        <RadixAvatar.Fallback
          delayMs={src ? 300 : 0}
          className="size-full grid place-items-center bg-primary-100 text-primary-800"
        >
          {getInitials(name)}
        </RadixAvatar.Fallback>
      </RadixAvatar.Root>
      {status && (
        <span
          className={cn(
            'absolute -bottom-0 -right-0 size-2.5 rounded-full ring-2 ring-surface',
            statusColor[status],
          )}
          aria-label={status}
        />
      )}
    </span>
  ),
);
Avatar.displayName = 'Avatar';

export interface AvatarGroupProps {
  people: { name: string; src?: string }[];
  max?: number;
  size?: AvatarProps['size'];
  className?: string;
}

/** Overlapping avatar stack with a +N overflow chip. */
export function AvatarGroup({ people, max = 4, size = 'sm', className }: AvatarGroupProps) {
  const shown = people.slice(0, max);
  const overflow = people.length - shown.length;
  return (
    <div className={cn('flex items-center', className)}>
      {shown.map((p, i) => (
        <div key={i} className="ring-2 ring-surface rounded-pill -ml-2 first:ml-0">
          <Avatar name={p.name} src={p.src} size={size} />
        </div>
      ))}
      {overflow > 0 && (
        <div
          className={cn(
            avatarVariants({ size }),
            'ring-2 ring-surface -ml-2 bg-surface-sunken text-fg-muted',
          )}
        >
          +{overflow}
        </div>
      )}
    </div>
  );
}
