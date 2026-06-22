import { useMemo, useState } from 'react';
import { Check, ChevronsUpDown, Search } from 'lucide-react';
import { cn } from '@/lib/cn';
import { inputShell, useFieldContext } from './Field';
import { PopoverRoot, PopoverTrigger, PopoverContent } from '../overlays/Popover';

export interface ComboboxOption {
  value: string;
  label: string;
  description?: string;
}

export interface ComboboxProps {
  options: ComboboxOption[];
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  invalid?: boolean;
  disabled?: boolean;
  className?: string;
}

/** Single-select with type-ahead filtering. */
export function Combobox({
  options,
  value,
  onChange,
  placeholder = 'Select…',
  searchPlaceholder = 'Search…',
  emptyMessage = 'No matches found.',
  invalid,
  disabled,
  className,
}: ComboboxProps) {
  const field = useFieldContext();
  const resolvedInvalid = invalid ?? field?.invalid ?? false;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const selected = options.find((o) => o.value === value);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => o.label.toLowerCase().includes(q));
  }, [options, query]);

  return (
    <PopoverRoot open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          disabled={disabled}
          aria-invalid={resolvedInvalid || undefined}
          className={cn(inputShell(resolvedInvalid), 'h-10 justify-between px-3', className)}
        >
          <span className={cn('truncate', !selected && 'text-fg-subtle')}>
            {selected?.label ?? placeholder}
          </span>
          <ChevronsUpDown className="size-4 shrink-0 text-fg-subtle" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
        <div className="flex items-center gap-2 border-b border-border px-3">
          <Search className="size-4 text-fg-subtle" aria-hidden />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            className="h-10 w-full bg-transparent text-body-sm outline-none placeholder:text-fg-subtle"
          />
        </div>
        <div className="max-h-60 overflow-y-auto scrollbar-thin p-1">
          {filtered.length === 0 ? (
            <p className="px-3 py-6 text-center text-body-sm text-fg-subtle">{emptyMessage}</p>
          ) : (
            filtered.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                  setQuery('');
                }}
                className="flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-body-sm text-fg hover:bg-surface-sunken"
              >
                <Check
                  className={cn(
                    'size-4 shrink-0 text-brand',
                    opt.value === value ? 'opacity-100' : 'opacity-0',
                  )}
                />
                <span className="flex flex-col">
                  <span>{opt.label}</span>
                  {opt.description && (
                    <span className="text-caption text-fg-subtle">{opt.description}</span>
                  )}
                </span>
              </button>
            ))
          )}
        </div>
      </PopoverContent>
    </PopoverRoot>
  );
}
