import { cn } from '@/lib/cn';

export interface SubnavItem {
  id: string;
  label: string;
}

export interface StickySubnavProps {
  items: SubnavItem[];
  activeId: string;
  onSelect: (id: string) => void;
  /** Optional right-aligned actions (e.g. buttons). */
  actions?: React.ReactNode;
  className?: string;
}

/** A sticky in-page section navigation, common on long detail/profile pages. */
export function StickySubnav({ items, activeId, onSelect, actions, className }: StickySubnavProps) {
  return (
    <div
      className={cn(
        'sticky top-16 z-[90] -mx-px flex items-center justify-between gap-4 border-b border-border bg-canvas/85 px-1 backdrop-blur',
        className,
      )}
    >
      <nav aria-label="Section" className="flex items-center gap-1 overflow-x-auto scrollbar-thin">
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              aria-current={active ? 'true' : undefined}
              className={cn(
                'relative whitespace-nowrap px-3 py-3 text-body-sm font-medium transition-colors',
                active ? 'text-fg' : 'text-fg-muted hover:text-fg',
              )}
            >
              {item.label}
              {active && (
                <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-brand" aria-hidden />
              )}
            </button>
          );
        })}
      </nav>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
}
