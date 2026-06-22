import { cn } from '@/lib/cn';

export interface FunnelStage {
  label: string;
  count: number;
}

export interface PipelineFunnelProps {
  stages: FunnelStage[];
  className?: string;
}

/** Horizontal recruiting funnel with proportional bars and conversion rates. */
export function PipelineFunnel({ stages, className }: PipelineFunnelProps) {
  const max = Math.max(...stages.map((s) => s.count), 1);
  return (
    <div className={cn('flex flex-col gap-2.5', className)}>
      {stages.map((stage, i) => {
        const pct = (stage.count / max) * 100;
        const prev = stages[i - 1]?.count;
        const conversion = prev ? Math.round((stage.count / prev) * 100) : null;
        return (
          <div key={stage.label} className="flex items-center gap-3">
            <div className="w-28 shrink-0 text-body-sm text-fg-muted">{stage.label}</div>
            <div className="relative h-9 flex-1 overflow-hidden rounded-md bg-surface-sunken">
              <div
                className="flex h-full items-center justify-end rounded-md bg-gradient-to-r from-primary-800 to-primary-600 px-3 transition-[width] duration-slow ease-entrance"
                style={{ width: `${Math.max(pct, 8)}%` }}
              >
                <span className="text-body-sm font-semibold tabular-nums text-white">
                  {stage.count}
                </span>
              </div>
            </div>
            <div className="w-14 shrink-0 text-right text-caption tabular-nums text-fg-subtle">
              {conversion != null ? `${conversion}%` : '—'}
            </div>
          </div>
        );
      })}
    </div>
  );
}
