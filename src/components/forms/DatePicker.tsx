import { useState } from 'react';
import { DayPicker, type DateRange } from 'react-day-picker';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/cn';
import { inputShell, useFieldContext } from './Field';
import { PopoverRoot, PopoverTrigger, PopoverContent } from '../overlays/Popover';

const dayPickerClassNames = {
  months: 'flex flex-col',
  month: 'space-y-3',
  caption: 'flex items-center justify-between px-1',
  caption_label: 'text-body-sm font-semibold text-fg',
  nav: 'flex items-center gap-1',
  nav_button:
    'grid size-7 place-items-center rounded-md text-fg-muted hover:bg-surface-sunken transition-colors',
  table: 'w-full border-collapse',
  head_row: 'flex',
  head_cell: 'w-9 text-caption font-medium text-fg-subtle',
  row: 'flex w-full mt-1',
  cell: 'p-0',
  day: 'grid size-9 place-items-center rounded-md text-body-sm text-fg hover:bg-surface-sunken transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
  day_selected: 'bg-brand text-brand-fg hover:bg-brand-hover',
  day_today: 'font-semibold text-brand ring-1 ring-inset ring-brand/40',
  day_outside: 'text-fg-subtle/50',
  day_disabled: 'text-fg-subtle/40 pointer-events-none',
  day_range_middle: 'bg-primary-50 text-fg rounded-none',
  day_range_start: 'rounded-r-none',
  day_range_end: 'rounded-l-none',
  day_hidden: 'invisible',
};

const navIcons = {
  IconLeft: () => <ChevronLeft className="size-4" />,
  IconRight: () => <ChevronRight className="size-4" />,
};

export interface DatePickerProps {
  value?: Date;
  onChange: (date?: Date) => void;
  placeholder?: string;
  invalid?: boolean;
  disabled?: boolean;
  className?: string;
}

export function DatePicker({
  value,
  onChange,
  placeholder = 'Select date',
  invalid,
  disabled,
  className,
}: DatePickerProps) {
  const field = useFieldContext();
  const resolvedInvalid = invalid ?? field?.invalid ?? false;
  const [open, setOpen] = useState(false);
  return (
    <PopoverRoot open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          disabled={disabled}
          aria-invalid={resolvedInvalid || undefined}
          className={cn(inputShell(resolvedInvalid), 'h-10 justify-start gap-2 px-3', className)}
        >
          <Calendar className="size-4 text-fg-subtle" />
          <span className={cn(!value && 'text-fg-subtle')}>
            {value ? format(value, 'MMM d, yyyy') : placeholder}
          </span>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-3">
        <DayPicker
          mode="single"
          selected={value}
          onSelect={(d) => {
            onChange(d);
            setOpen(false);
          }}
          showOutsideDays
          classNames={dayPickerClassNames}
          components={navIcons}
        />
      </PopoverContent>
    </PopoverRoot>
  );
}

export interface DateRangePickerProps {
  value?: DateRange;
  onChange: (range?: DateRange) => void;
  placeholder?: string;
  invalid?: boolean;
  disabled?: boolean;
  className?: string;
}

export function DateRangePicker({
  value,
  onChange,
  placeholder = 'Select date range',
  invalid,
  disabled,
  className,
}: DateRangePickerProps) {
  const field = useFieldContext();
  const resolvedInvalid = invalid ?? field?.invalid ?? false;
  const [open, setOpen] = useState(false);
  const label =
    value?.from && value?.to
      ? `${format(value.from, 'MMM d')} – ${format(value.to, 'MMM d, yyyy')}`
      : value?.from
        ? `${format(value.from, 'MMM d, yyyy')} – …`
        : placeholder;
  return (
    <PopoverRoot open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          disabled={disabled}
          aria-invalid={resolvedInvalid || undefined}
          className={cn(inputShell(resolvedInvalid), 'h-10 justify-start gap-2 px-3', className)}
        >
          <Calendar className="size-4 text-fg-subtle" />
          <span className={cn(!value?.from && 'text-fg-subtle')}>{label}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-3">
        <DayPicker
          mode="range"
          numberOfMonths={2}
          selected={value}
          onSelect={onChange}
          showOutsideDays
          classNames={dayPickerClassNames}
          components={navIcons}
          className="[&_.rdp-months]:flex-row [&_.rdp-months]:gap-4"
        />
      </PopoverContent>
    </PopoverRoot>
  );
}

export type { DateRange };
