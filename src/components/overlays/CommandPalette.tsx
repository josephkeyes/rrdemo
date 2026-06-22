import { useEffect, useMemo, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Search, CornerDownLeft } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface CommandItem {
  id: string;
  label: string;
  group?: string;
  icon?: React.ReactNode;
  shortcut?: string;
  keywords?: string;
  onSelect: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: CommandItem[];
  placeholder?: string;
}

/** ⌘K-style command palette with keyboard navigation. */
export function CommandPalette({
  open,
  onOpenChange,
  items,
  placeholder = 'Search candidates, mandates, actions…',
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) =>
      `${i.label} ${i.group ?? ''} ${i.keywords ?? ''}`.toLowerCase().includes(q),
    );
  }, [items, query]);

  const groups = useMemo(() => {
    const map = new Map<string, CommandItem[]>();
    for (const item of filtered) {
      const g = item.group ?? 'Results';
      if (!map.has(g)) map.set(g, []);
      map.get(g)!.push(item);
    }
    return [...map.entries()];
  }, [filtered]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActive(0);
    }
  }, [open]);

  useEffect(() => setActive(0), [query]);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      filtered[active]?.onSelect();
      onOpenChange(false);
    }
  }

  let flatIndex = -1;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[1100] bg-[var(--color-scrim)] backdrop-blur-[1px] data-[state=open]:animate-fade-in" />
        <Dialog.Content
          onKeyDown={handleKeyDown}
          className="fixed left-1/2 top-[15vh] z-[1200] w-[calc(100vw-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-xl border border-border bg-surface-raised shadow-xl data-[state=open]:animate-slide-up-fade focus:outline-none"
        >
          <Dialog.Title className="sr-only">Command palette</Dialog.Title>
          <div className="flex items-center gap-3 border-b border-border px-4">
            <Search className="size-4 text-fg-subtle" aria-hidden />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={placeholder}
              className="h-14 flex-1 bg-transparent text-body text-fg placeholder:text-fg-subtle focus:outline-none"
              aria-label="Command palette search"
            />
            <kbd className="hidden rounded border border-border bg-surface-sunken px-1.5 py-0.5 text-caption text-fg-subtle sm:inline">
              ESC
            </kbd>
          </div>
          <div ref={listRef} className="max-h-80 overflow-y-auto scrollbar-thin p-2">
            {filtered.length === 0 ? (
              <p className="px-3 py-8 text-center text-body-sm text-fg-subtle">
                No results for “{query}”.
              </p>
            ) : (
              groups.map(([group, groupItems]) => (
                <div key={group} className="mb-1">
                  <p className="px-2.5 py-1.5 text-eyebrow text-fg-subtle">{group}</p>
                  {groupItems.map((item) => {
                    flatIndex += 1;
                    const idx = flatIndex;
                    return (
                      <button
                        key={item.id}
                        onMouseEnter={() => setActive(idx)}
                        onClick={() => {
                          item.onSelect();
                          onOpenChange(false);
                        }}
                        className={cn(
                          'flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-left text-body-sm text-fg',
                          active === idx ? 'bg-surface-sunken' : 'bg-transparent',
                        )}
                      >
                        {item.icon && <span className="text-fg-subtle [&>svg]:size-4">{item.icon}</span>}
                        <span className="flex-1 truncate">{item.label}</span>
                        {item.shortcut && (
                          <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 text-caption text-fg-subtle">
                            {item.shortcut}
                          </kbd>
                        )}
                        {active === idx && <CornerDownLeft className="size-3.5 text-fg-subtle" />}
                      </button>
                    );
                  })}
                </div>
              ))
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/** Registers a ⌘K / Ctrl+K listener to toggle a command palette. */
export function useCommandPalette() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);
  return { open, setOpen } as const;
}
