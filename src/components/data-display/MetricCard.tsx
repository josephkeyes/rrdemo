import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Card } from './Card';

export interface MetricCardProps {
  label: string;
  value: React.ReactNode;
  /** Signed delta as a percentage or absolute, e.g. +12.4. */
  delta?: number;
  deltaLabel?: string;
  /** Whether an increase is good (green) or bad (red). */
  invertDelta?: boolean;
  icon?: React.ReactNode;
  /** Optional sparkline / mini chart rendered at the bottom. */
  chart?: React.ReactNode;
  footnote?: string;
  className?: string;
}

export function MetricCard({
  label,
  value,
  delta,
  deltaLabel,
  invertDelta,
  icon,
  chart,
  footnote,
  className,
}: MetricCardProps) {
  const positive = delta != null && delta > 0;
  const negative = delta != null && delta < 0;
  const good = invertDelta ? negative : positive;
  const bad = invertDelta ? positive : negative;
  const TrendIcon = positive ? TrendingUp : negative ? TrendingDown : Minus;

  return (
    <Card padding="md" className={cn('flex flex-col gap-3', className)}>
      <div className="flex items-start justify-between">
        <p className="text-body-sm font-medium text-fg-muted">{label}</p>
        {icon && (
          <span className="grid size-9 place-items-center rounded-md bg-surface-sunken text-fg-subtle [&>svg]:size-4">
            {icon}
          </span>
        )}
      </div>
      <div className="flex items-end justify-between gap-3">
        <p className="text-h2 font-semibold tabular-nums tracking-tight text-fg">{value}</p>
        {delta != null && (
          <span
            className={cn(
              'mb-1 inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-body-sm font-medium tabular-nums',
              good && 'bg-success-soft text-success',
              bad && 'bg-error-soft text-error',
              !good && !bad && 'bg-surface-sunken text-fg-muted',
            )}
          >
            <TrendIcon className="size-3.5" />
            {delta > 0 ? '+' : ''}
            {delta}
            {deltaLabel ?? '%'}
          </span>
        )}
      </div>
      {chart && <div className="h-12">{chart}</div>}
      {footnote && <p className="text-caption text-fg-subtle">{footnote}</p>}
    </Card>
  );
}
