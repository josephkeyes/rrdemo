import { forwardRef } from 'react';
import * as RadixCheckbox from '@radix-ui/react-checkbox';
import * as RadixRadio from '@radix-ui/react-radio-group';
import * as RadixSwitch from '@radix-ui/react-switch';
import { Check, Minus } from 'lucide-react';
import { cn } from '@/lib/cn';

/* ----------------------------------- Checkbox ---------------------------------- */

export interface CheckboxProps
  extends React.ComponentPropsWithoutRef<typeof RadixCheckbox.Root> {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  indeterminate?: boolean;
}

export const Checkbox = forwardRef<HTMLButtonElement, CheckboxProps>(
  ({ className, label, hint, indeterminate, id, ...props }, ref) => {
    const checkbox = (
      <RadixCheckbox.Root
        ref={ref}
        id={id}
        className={cn(
          'grid size-[18px] shrink-0 place-items-center rounded border border-border-strong bg-surface transition-colors',
          'data-[state=checked]:border-brand data-[state=checked]:bg-brand data-[state=indeterminate]:border-brand data-[state=indeterminate]:bg-brand',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          'disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
        {...props}
      >
        <RadixCheckbox.Indicator className="text-brand-fg">
          {indeterminate ? <Minus className="size-3.5" /> : <Check className="size-3.5" />}
        </RadixCheckbox.Indicator>
      </RadixCheckbox.Root>
    );
    if (!label) return checkbox;
    return (
      <label htmlFor={id} className="flex cursor-pointer items-start gap-2.5">
        <span className="mt-0.5">{checkbox}</span>
        <span className="flex flex-col">
          <span className="text-body-sm text-fg">{label}</span>
          {hint && <span className="text-caption text-fg-subtle">{hint}</span>}
        </span>
      </label>
    );
  },
);
Checkbox.displayName = 'Checkbox';

/* ------------------------------------ Radio ------------------------------------ */

export interface RadioOption {
  value: string;
  label: React.ReactNode;
  hint?: React.ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps
  extends React.ComponentPropsWithoutRef<typeof RadixRadio.Root> {
  options: RadioOption[];
}

export const RadioGroup = forwardRef<HTMLDivElement, RadioGroupProps>(
  ({ options, className, ...props }, ref) => (
    <RadixRadio.Root ref={ref} className={cn('flex flex-col gap-3', className)} {...props}>
      {options.map((opt) => {
        const itemId = `radio-${opt.value}`;
        return (
          <label key={opt.value} htmlFor={itemId} className="flex cursor-pointer items-start gap-2.5">
            <RadixRadio.Item
              id={itemId}
              value={opt.value}
              disabled={opt.disabled}
              className={cn(
                'mt-0.5 grid size-[18px] shrink-0 place-items-center rounded-full border border-border-strong bg-surface',
                'data-[state=checked]:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                'disabled:cursor-not-allowed disabled:opacity-50',
              )}
            >
              <RadixRadio.Indicator className="block size-2.5 rounded-full bg-brand" />
            </RadixRadio.Item>
            <span className="flex flex-col">
              <span className="text-body-sm text-fg">{opt.label}</span>
              {opt.hint && <span className="text-caption text-fg-subtle">{opt.hint}</span>}
            </span>
          </label>
        );
      })}
    </RadixRadio.Root>
  ),
);
RadioGroup.displayName = 'RadioGroup';

/* --------------------------------- Switch / Toggle ----------------------------- */

export interface SwitchProps extends React.ComponentPropsWithoutRef<typeof RadixSwitch.Root> {
  label?: React.ReactNode;
  hint?: React.ReactNode;
}

export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(
  ({ className, label, hint, id, ...props }, ref) => {
    const sw = (
      <RadixSwitch.Root
        ref={ref}
        id={id}
        className={cn(
          'relative h-5 w-9 shrink-0 rounded-pill border border-transparent bg-neutral-300 transition-colors',
          'data-[state=checked]:bg-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          'disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
        {...props}
      >
        <RadixSwitch.Thumb className="block size-4 translate-x-0.5 rounded-full bg-white shadow-sm transition-transform duration-base data-[state=checked]:translate-x-[18px]" />
      </RadixSwitch.Root>
    );
    if (!label) return sw;
    return (
      <label htmlFor={id} className="flex cursor-pointer items-center justify-between gap-3">
        <span className="flex flex-col">
          <span className="text-body-sm text-fg">{label}</span>
          {hint && <span className="text-caption text-fg-subtle">{hint}</span>}
        </span>
        {sw}
      </label>
    );
  },
);
Switch.displayName = 'Switch';
