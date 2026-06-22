import { forwardRef } from 'react';
import { cn } from '@/lib/cn';
import { inputShell, useFieldContext } from './Field';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, invalid, id, rows = 4, ...props }, ref) => {
    const field = useFieldContext();
    const resolvedInvalid = invalid ?? field?.invalid ?? false;
    return (
      <textarea
        ref={ref}
        id={id ?? field?.id}
        rows={rows}
        aria-invalid={resolvedInvalid || undefined}
        aria-describedby={field ? (field.invalid ? field.errorId : field.descriptionId) : undefined}
        required={field?.required}
        className={cn(inputShell(resolvedInvalid), 'min-h-[5rem] resize-y px-3 py-2.5', className)}
        {...props}
      />
    );
  },
);
Textarea.displayName = 'Textarea';
