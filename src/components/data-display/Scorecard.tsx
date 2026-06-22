import { cn } from '@/lib/cn';
import { ProgressBar } from '../foundations/Progress';

export interface ScorecardCriterion {
  label: string;
  score: number; // 0-100
  weight?: number;
  note?: string;
}

export interface ScorecardProps {
  criteria: ScorecardCriterion[];
  /** Optional overall score override; otherwise weighted average is computed. */
  overall?: number;
  className?: string;
}

function tone(score: number) {
  if (score >= 75) return 'success' as const;
  if (score >= 50) return 'brand' as const;
  if (score >= 30) return 'warning' as const;
  return 'error' as const;
}

export function Scorecard({ criteria, overall, className }: ScorecardProps) {
  const totalWeight = criteria.reduce((sum, c) => sum + (c.weight ?? 1), 0);
  const computed =
    overall ??
    Math.round(
      criteria.reduce((sum, c) => sum + c.score * (c.weight ?? 1), 0) / (totalWeight || 1),
    );

  return (
    <div className={cn('flex flex-col gap-5', className)}>
      <div className="flex items-center gap-4">
        <div className="grid size-16 shrink-0 place-items-center rounded-full border-2 border-brand/20 bg-primary-50">
          <span className="text-h3 font-semibold tabular-nums text-brand">{computed}</span>
        </div>
        <div>
          <p className="text-eyebrow text-accent">Overall Fit</p>
          <p className="text-body-sm text-fg-muted">
            Weighted across {criteria.length} assessment criteria
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        {criteria.map((c) => (
          <div key={c.label}>
            <div className="mb-1.5 flex items-center justify-between gap-3">
              <span className="text-body-sm font-medium text-fg">
                {c.label}
                {c.weight != null && (
                  <span className="ml-2 text-caption font-normal text-fg-subtle">
                    {Math.round(((c.weight ?? 1) / totalWeight) * 100)}% weight
                  </span>
                )}
              </span>
              <span className="text-body-sm font-semibold tabular-nums text-fg">{c.score}</span>
            </div>
            <ProgressBar value={c.score} tone={tone(c.score)} size="sm" />
            {c.note && <p className="mt-1 text-caption text-fg-subtle">{c.note}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

export interface BenchmarkMatrixProps {
  competencies: { competency: string; score: number; benchmark: number }[];
  className?: string;
}

/** Tabular benchmark comparison of candidate vs peer percentile. */
export function BenchmarkMatrix({ competencies, className }: BenchmarkMatrixProps) {
  return (
    <div className={cn('overflow-hidden rounded-lg border border-border', className)}>
      <table className="w-full text-body-sm">
        <thead className="border-b border-border bg-surface-sunken text-eyebrow text-fg-subtle">
          <tr>
            <th className="px-4 py-2.5 text-left">Competency</th>
            <th className="px-4 py-2.5 text-right">Candidate</th>
            <th className="px-4 py-2.5 text-right">Benchmark</th>
            <th className="px-4 py-2.5 text-right">Delta</th>
          </tr>
        </thead>
        <tbody>
          {competencies.map((c) => {
            const delta = c.score - c.benchmark;
            return (
              <tr key={c.competency} className="border-b border-border last:border-0">
                <td className="px-4 py-2.5 text-fg">{c.competency}</td>
                <td className="px-4 py-2.5 text-right font-medium tabular-nums text-fg">{c.score}</td>
                <td className="px-4 py-2.5 text-right tabular-nums text-fg-muted">{c.benchmark}</td>
                <td
                  className={cn(
                    'px-4 py-2.5 text-right font-medium tabular-nums',
                    delta > 0 ? 'text-success' : delta < 0 ? 'text-error' : 'text-fg-muted',
                  )}
                >
                  {delta > 0 ? '+' : ''}
                  {delta}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
