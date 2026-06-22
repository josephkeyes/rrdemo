import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';
import { PopoverRoot, PopoverTrigger, PopoverContent } from '../overlays/Popover';

export interface MegaMenuColumn {
  heading: string;
  items: { label: string; description?: string; icon?: React.ReactNode; onClick?: () => void }[];
}

export interface MegaMenuProps {
  trigger: string;
  columns: MegaMenuColumn[];
  featured?: React.ReactNode;
  className?: string;
}

/** Editorial mega-menu modeled on the RRA capability/expertise navigation. */
export function MegaMenu({ trigger, columns, featured, className }: MegaMenuProps) {
  return (
    <PopoverRoot>
      <PopoverTrigger asChild>
        <button className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-body-sm font-medium text-fg-muted transition-colors hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:text-fg">
          {trigger}
          <ChevronDown className="size-4 transition-transform data-[state=open]:rotate-180" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className={cn('w-[min(48rem,90vw)] p-0', className)}>
        <div className="flex">
          <div className="grid flex-1 grid-cols-2 gap-x-8 gap-y-6 p-6">
            {columns.map((col) => (
              <div key={col.heading}>
                <p className="mb-2 text-eyebrow text-accent">{col.heading}</p>
                <ul className="flex flex-col gap-0.5">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <button
                        onClick={item.onClick}
                        className="flex w-full items-start gap-2.5 rounded-md p-2 text-left transition-colors hover:bg-surface-sunken"
                      >
                        {item.icon && <span className="mt-0.5 text-fg-subtle [&>svg]:size-4">{item.icon}</span>}
                        <span>
                          <span className="block text-body-sm font-medium text-fg">{item.label}</span>
                          {item.description && (
                            <span className="block text-caption text-fg-subtle">{item.description}</span>
                          )}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {featured && (
            <div className="w-64 shrink-0 rounded-r-lg bg-surface-sunken p-6">{featured}</div>
          )}
        </div>
      </PopoverContent>
    </PopoverRoot>
  );
}
