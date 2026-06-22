import * as RadixTabs from '@radix-ui/react-tabs';
import { cn } from '@/lib/cn';
import { Badge } from '../foundations/Badge';

export interface TabItem {
  value: string;
  label: string;
  icon?: React.ReactNode;
  count?: number;
  disabled?: boolean;
}

export interface SectionTabsProps extends React.ComponentPropsWithoutRef<typeof RadixTabs.Root> {
  items: TabItem[];
  /** underline (default editorial style) or pill. */
  appearance?: 'underline' | 'pill';
  children?: React.ReactNode;
}

/** Horizontal section tabs with an understated underline indicator. */
export function SectionTabs({ items, appearance = 'underline', className, children, ...props }: SectionTabsProps) {
  return (
    <RadixTabs.Root className={cn('flex flex-col', className)} {...props}>
      <RadixTabs.List
        className={cn(
          'flex items-center gap-1',
          appearance === 'underline' ? 'border-b border-border' : 'rounded-lg bg-surface-sunken p-1',
        )}
      >
        {items.map((item) => (
          <RadixTabs.Trigger
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            className={cn(
              'group relative inline-flex items-center gap-2 text-body-sm font-medium transition-colors',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:rounded-sm',
              'disabled:pointer-events-none disabled:opacity-50 [&>svg]:size-4',
              appearance === 'underline'
                ? 'px-1 pb-3 pt-2 text-fg-muted data-[state=active]:text-fg'
                : 'rounded-md px-3 py-1.5 text-fg-muted data-[state=active]:bg-surface data-[state=active]:text-fg data-[state=active]:shadow-sm',
            )}
          >
            {item.icon}
            {item.label}
            {item.count != null && (
              <Badge size="sm" variant="neutral" className="group-data-[state=active]:bg-primary-50 group-data-[state=active]:text-primary-800">
                {item.count}
              </Badge>
            )}
            {appearance === 'underline' && (
              <span className="absolute inset-x-0 -bottom-px h-0.5 scale-x-0 rounded-full bg-brand transition-transform duration-base group-data-[state=active]:scale-x-100" />
            )}
          </RadixTabs.Trigger>
        ))}
      </RadixTabs.List>
      {children}
    </RadixTabs.Root>
  );
}

export const TabsContent = RadixTabs.Content;

/** Vertical tab navigation for settings-style layouts. */
export function VerticalTabs({ items, className, children, ...props }: SectionTabsProps) {
  return (
    <RadixTabs.Root orientation="vertical" className={cn('flex gap-6', className)} {...props}>
      <RadixTabs.List className="flex w-56 shrink-0 flex-col gap-0.5">
        {items.map((item) => (
          <RadixTabs.Trigger
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            className={cn(
              'group flex items-center gap-2.5 rounded-md px-3 py-2 text-left text-body-sm font-medium text-fg-muted transition-colors',
              'hover:bg-surface-sunken hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              'data-[state=active]:bg-primary-50 data-[state=active]:text-primary-800 [&>svg]:size-4',
            )}
          >
            {item.icon}
            <span className="flex-1">{item.label}</span>
            {item.count != null && <span className="text-caption tabular-nums text-fg-subtle">{item.count}</span>}
          </RadixTabs.Trigger>
        ))}
      </RadixTabs.List>
      <div className="min-w-0 flex-1">{children}</div>
    </RadixTabs.Root>
  );
}
