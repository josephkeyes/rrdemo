import { cn } from '@/lib/cn';

export interface TimelineItem {
  id: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  meta?: React.ReactNode;
  icon?: React.ReactNode;
  tone?: 'brand' | 'success' | 'warning' | 'error' | 'neutral';
  body?: React.ReactNode;
}

const toneRing: Record<string, string> = {
  brand: 'border-brand bg-primary-50 text-brand',
  success: 'border-success bg-success-soft text-success',
  warning: 'border-warning bg-warning-soft text-warning',
  error: 'border-error bg-error-soft text-error',
  neutral: 'border-border-strong bg-surface-sunken text-fg-subtle',
};

export interface TimelineProps {
  items: TimelineItem[];
  className?: string;
}

/** Vertical timeline — used for career history and search activity. */
export function Timeline({ items, className }: TimelineProps) {
  return (
    <ol className={cn('relative flex flex-col', className)}>
      {items.map((item, i) => (
        <li key={item.id} className="relative flex gap-4 pb-6 last:pb-0">
          {i < items.length - 1 && (
            <span className="absolute left-[15px] top-8 h-[calc(100%-1rem)] w-px bg-border" aria-hidden />
          )}
          <span
            className={cn(
              'z-[1] grid size-8 shrink-0 place-items-center rounded-full border [&>svg]:size-4',
              toneRing[item.tone ?? 'neutral'],
            )}
          >
            {item.icon}
          </span>
          <div className="flex-1 pt-0.5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <p className="text-body-sm font-semibold text-fg">{item.title}</p>
              {item.meta && <span className="text-caption text-fg-subtle">{item.meta}</span>}
            </div>
            {item.subtitle && <p className="text-body-sm text-fg-muted">{item.subtitle}</p>}
            {item.body && <div className="mt-2 text-body-sm text-fg-muted">{item.body}</div>}
          </div>
        </li>
      ))}
    </ol>
  );
}
