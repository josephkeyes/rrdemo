import { useMemo, useState } from 'react';
import { Check, ChevronsUpDown, Search } from 'lucide-react';
import { cn } from '@/lib/cn';
import { inputShell, useFieldContext } from './Field';
import { PopoverRoot, PopoverTrigger, PopoverContent } from '../overlays/Popover';
import { Tag } from '../foundations/Badge';
import type { ComboboxOption } from './Combobox';

export interface MultiSelectProps {
  options: ComboboxOption[];
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  maxVisibleTags?: number;
  invalid?: boolean;
  disabled?: boolean;
  className?: string;
}

/** Multi-select with inline removable tags and type-ahead filtering. */
export function MultiSelect({
  options,
  value,
  onChange,
  placeholder = 'Select…',
  searchPlaceholder = 'Search…',
  maxVisibleTags = 4,
  invalid,
  disabled,
  className,
}: MultiSelectProps) {
  const field = useFieldContext();
  const resolvedInvalid = invalid ?? field?.invalid ?? false;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const selectedOptions = options.filter((o) => value.includes(o.value));
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => o.label.toLowerCase().includes(q));
  }, [options, query]);

  function toggle(v: string) {
    onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);
  }

  const visible = selectedOptions.slice(0, maxVisibleTags);
  const overflow = selectedOptions.length - visible.length;

  return (
    <PopoverRoot open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          disabled={disabled}
          aria-invalid={resolvedInvalid || undefined}
          className={cn(
            inputShell(resolvedInvalid),
            'min-h-10 flex-wrap justify-between gap-1.5 px-2 py-1.5',
            className,
          )}
        >
          <span className="flex flex-1 flex-wrap items-center gap-1.5">
            {selectedOptions.length === 0 && (
              <span className="px-1 text-fg-subtle">{placeholder}</span>
            )}
            {visible.map((opt) => (
              <Tag
                key={opt.value}
                onRemove={() => toggle(opt.value)}
                onClick={(e) => e.stopPropagation()}
              >
                {opt.label}
              </Tag>
            ))}
            {overflow > 0 && (
              <span className="px-1 text-body-sm text-fg-subtle">+{overflow} more</span>
            )}
          </span>
          <ChevronsUpDown className="size-4 shrink-0 self-center text-fg-subtle" />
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
            <p className="px-3 py-6 text-center text-body-sm text-fg-subtle">No matches found.</p>
          ) : (
            filtered.map((opt) => {
              const checked = value.includes(opt.value);
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => toggle(opt.value)}
                  className="flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-body-sm text-fg hover:bg-surface-sunken"
                >
                  <span
                    className={cn(
                      'grid size-4 place-items-center rounded border',
                      checked ? 'border-brand bg-brand text-brand-fg' : 'border-border-strong',
                    )}
                  >
                    {checked && <Check className="size-3" />}
                  </span>
                  {opt.label}
                </button>
              );
            })
          )}
        </div>
      </PopoverContent>
    </PopoverRoot>
  );
}
