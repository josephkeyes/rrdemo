import { forwardRef } from 'react';
import * as RadixSelect from '@radix-ui/react-select';
import { Check, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';
import { inputShell, useFieldContext } from './Field';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  name?: string;
}

const sizeMap = { sm: 'h-8 px-2.5', md: 'h-10 px-3', lg: 'h-12 px-3.5' };

export const Select = forwardRef<HTMLButtonElement, SelectProps>(
  ({ options, value, defaultValue, onValueChange, placeholder = 'Select…', disabled, invalid, size = 'md', className, name }, ref) => {
    const field = useFieldContext();
    const resolvedInvalid = invalid ?? field?.invalid ?? false;
    return (
      <RadixSelect.Root value={value} defaultValue={defaultValue} onValueChange={onValueChange} disabled={disabled} name={name}>
        <RadixSelect.Trigger
          ref={ref}
          id={field?.id}
          aria-invalid={resolvedInvalid || undefined}
          className={cn(
            inputShell(resolvedInvalid),
            sizeMap[size],
            'justify-between data-[placeholder]:text-fg-subtle',
            className,
          )}
        >
          <RadixSelect.Value placeholder={placeholder} />
          <RadixSelect.Icon>
            <ChevronDown className="size-4 text-fg-subtle" />
          </RadixSelect.Icon>
        </RadixSelect.Trigger>
        <RadixSelect.Portal>
          <RadixSelect.Content
            position="popper"
            sideOffset={6}
            className="z-[1300] max-h-72 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-lg border border-border bg-surface-raised p-1 shadow-lg data-[state=open]:animate-slide-up-fade"
          >
            <RadixSelect.Viewport className="p-0">
              {options.map((opt) => (
                <RadixSelect.Item
                  key={opt.value}
                  value={opt.value}
                  disabled={opt.disabled}
                  className="relative flex cursor-pointer select-none items-center rounded-md py-2 pl-8 pr-3 text-body-sm text-fg outline-none data-[highlighted]:bg-surface-sunken data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
                >
                  <RadixSelect.ItemIndicator className="absolute left-2 inline-flex">
                    <Check className="size-4 text-brand" />
                  </RadixSelect.ItemIndicator>
                  <RadixSelect.ItemText>{opt.label}</RadixSelect.ItemText>
                </RadixSelect.Item>
              ))}
            </RadixSelect.Viewport>
          </RadixSelect.Content>
        </RadixSelect.Portal>
      </RadixSelect.Root>
    );
  },
);
Select.displayName = 'Select';
