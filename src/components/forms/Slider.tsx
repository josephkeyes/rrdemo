import { forwardRef } from 'react';
import * as RadixSlider from '@radix-ui/react-slider';
import { cn } from '@/lib/cn';

export interface SliderProps extends React.ComponentPropsWithoutRef<typeof RadixSlider.Root> {
  /** Render the current value(s) as labels above the track. */
  showValue?: boolean;
  formatValue?: (value: number) => string;
}

export const Slider = forwardRef<HTMLSpanElement, SliderProps>(
  ({ className, showValue, formatValue = (v) => String(v), value, defaultValue, ...props }, ref) => {
    const current = (value ?? defaultValue ?? [0]) as number[];
    return (
      <div className="flex flex-col gap-2">
        {showValue && (
          <div className="flex justify-between text-body-sm tabular-nums text-fg-muted">
            {current.map((v, i) => (
              <span key={i}>{formatValue(v)}</span>
            ))}
          </div>
        )}
        <RadixSlider.Root
          ref={ref}
          value={value}
          defaultValue={defaultValue}
          className={cn('relative flex h-5 w-full touch-none select-none items-center', className)}
          {...props}
        >
          <RadixSlider.Track className="relative h-1.5 w-full grow rounded-pill bg-surface-sunken">
            <RadixSlider.Range className="absolute h-full rounded-pill bg-brand" />
          </RadixSlider.Track>
          {current.map((_, i) => (
            <RadixSlider.Thumb
              key={i}
              className="block size-4 rounded-full border-2 border-brand bg-surface shadow-sm transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              aria-label={`Value ${i + 1}`}
            />
          ))}
        </RadixSlider.Root>
      </div>
    );
  },
);
Slider.displayName = 'Slider';
