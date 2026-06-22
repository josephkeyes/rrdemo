import { forwardRef } from 'react';
import { Search, X, Loader2 } from 'lucide-react';
import { cn } from '@/lib/cn';
import { inputShell } from './Field';

export interface SearchInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  value: string;
  onChange: (value: string) => void;
  onClear?: () => void;
  loading?: boolean;
  inputSize?: 'sm' | 'md' | 'lg';
}

const sizeMap = { sm: 'h-8 px-2.5', md: 'h-10 px-3', lg: 'h-12 px-3.5' };

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({ className, value, onChange, onClear, loading, inputSize = 'md', placeholder = 'Search…', ...props }, ref) => (
    <div className={cn(inputShell(false), sizeMap[inputSize], className)} role="search">
      {loading ? (
        <Loader2 className="size-4 shrink-0 animate-spin text-fg-subtle" aria-hidden />
      ) : (
        <Search className="size-4 shrink-0 text-fg-subtle" aria-hidden />
      )}
      <input
        ref={ref}
        type="search"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="h-full w-full min-w-0 bg-transparent outline-none placeholder:text-fg-subtle [&::-webkit-search-cancel-button]:hidden"
        {...props}
      />
      {value && (
        <button
          type="button"
          onClick={() => {
            onChange('');
            onClear?.();
          }}
          aria-label="Clear search"
          className="grid size-5 shrink-0 place-items-center rounded-sm text-fg-subtle hover:bg-surface-sunken hover:text-fg"
        >
          <X className="size-3.5" />
        </button>
      )}
    </div>
  ),
);
SearchInput.displayName = 'SearchInput';
