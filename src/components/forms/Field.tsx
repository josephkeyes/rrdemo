import { createContext, useContext, useId } from 'react';
import * as Label from '@radix-ui/react-label';
import { AlertCircle } from 'lucide-react';
import { cn } from '@/lib/cn';

interface FieldContextValue {
  id: string;
  descriptionId: string;
  errorId: string;
  invalid: boolean;
  required: boolean;
}

const FieldContext = createContext<FieldContextValue | null>(null);

export function useFieldContext() {
  return useContext(FieldContext);
}

export interface FieldProps {
  label?: React.ReactNode;
  /** Helper text shown below the control. */
  hint?: React.ReactNode;
  /** Error message — when present, the field renders its invalid state. */
  error?: string;
  required?: boolean;
  /** Optional trailing element on the label row (e.g. "Optional", char count). */
  labelAddon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

/**
 * Accessible field wrapper that wires label, hint and error text to the control
 * via aria-describedby / aria-invalid. Works with native inputs and our
 * controlled form components alike.
 */
export function Field({
  label,
  hint,
  error,
  required,
  labelAddon,
  children,
  className,
}: FieldProps) {
  const id = useId();
  const descriptionId = `${id}-description`;
  const errorId = `${id}-error`;
  const invalid = Boolean(error);

  return (
    <FieldContext.Provider value={{ id, descriptionId, errorId, invalid, required: !!required }}>
      <div className={cn('flex flex-col gap-1.5', className)}>
        {label && (
          <div className="flex items-baseline justify-between gap-2">
            <Label.Root
              htmlFor={id}
              className="text-body-sm font-medium text-fg"
            >
              {label}
              {required && <span className="ml-0.5 text-error">*</span>}
            </Label.Root>
            {labelAddon && <span className="text-caption text-fg-subtle">{labelAddon}</span>}
          </div>
        )}
        {children}
        {hint && !invalid && (
          <p id={descriptionId} className="text-caption text-fg-subtle">
            {hint}
          </p>
        )}
        {invalid && (
          <p id={errorId} className="flex items-center gap-1.5 text-caption text-error">
            <AlertCircle className="size-3.5 shrink-0" aria-hidden />
            {error}
          </p>
        )}
      </div>
    </FieldContext.Provider>
  );
}

/** Shared input shell classes so all text-like controls look identical. */
export const inputShell = (invalid?: boolean) =>
  cn(
    'flex w-full items-center gap-2 rounded-md border bg-surface text-body-sm text-fg',
    'transition-[border-color,box-shadow] duration-fast ease-standard',
    'placeholder:text-fg-subtle',
    'focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-1 focus-within:ring-offset-canvas focus-within:border-brand',
    'disabled:cursor-not-allowed disabled:opacity-60',
    invalid ? 'border-error focus-within:ring-error/60 focus-within:border-error' : 'border-border-strong',
  );
