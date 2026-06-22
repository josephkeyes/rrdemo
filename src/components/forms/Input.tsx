import { forwardRef } from 'react';
import { cn } from '@/lib/cn';
import { inputShell, useFieldContext } from './Field';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  /** Inline element on the right, e.g. a unit label or button. */
  addon?: React.ReactNode;
  invalid?: boolean;
  inputSize?: 'sm' | 'md' | 'lg';
}

const sizeMap = {
  sm: 'h-8 px-2.5',
  md: 'h-10 px-3',
  lg: 'h-12 px-3.5',
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, leadingIcon, trailingIcon, addon, invalid, inputSize = 'md', id, ...props }, ref) => {
    const field = useFieldContext();
    const resolvedInvalid = invalid ?? field?.invalid ?? false;
    return (
      <div
        className={cn(
          inputShell(resolvedInvalid),
          sizeMap[inputSize],
          props.disabled && 'opacity-60',
          className,
        )}
      >
        {leadingIcon && <span className="text-fg-subtle [&>svg]:size-4">{leadingIcon}</span>}
        <input
          ref={ref}
          id={id ?? field?.id}
          aria-invalid={resolvedInvalid || undefined}
          aria-describedby={
            field ? (field.invalid ? field.errorId : field.descriptionId) : undefined
          }
          required={field?.required}
          className="h-full w-full min-w-0 bg-transparent outline-none placeholder:text-fg-subtle"
          {...props}
        />
        {trailingIcon && <span className="text-fg-subtle [&>svg]:size-4">{trailingIcon}</span>}
        {addon && <span className="shrink-0 text-body-sm text-fg-subtle">{addon}</span>}
      </div>
    );
  },
);
Input.displayName = 'Input';
