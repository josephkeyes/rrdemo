import { MapPin, Building2, Star } from 'lucide-react';
import { cn } from '@/lib/cn';
import { formatCompactCurrency } from '@/lib/format';
import { Card } from '../data-display/Card';
import { Avatar } from '../foundations/Avatar';
import { Badge } from '../foundations/Badge';
import { PIPELINE_STAGES, type Candidate } from '@/types';

export interface CandidateCardProps {
  candidate: Candidate;
  selected?: boolean;
  compact?: boolean;
  onClick?: () => void;
  className?: string;
}

function fitTone(score: number) {
  if (score >= 80) return 'success' as const;
  if (score >= 60) return 'brand' as const;
  if (score >= 40) return 'warning' as const;
  return 'neutral' as const;
}

export function CandidateCard({ candidate, selected, compact, onClick, className }: CandidateCardProps) {
  const stage = PIPELINE_STAGES.find((s) => s.id === candidate.stage);

  if (compact) {
    return (
      <button
        onClick={onClick}
        className={cn(
          'flex w-full items-center gap-3 border-b border-border px-4 py-3 text-left transition-colors hover:bg-surface-sunken/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
          selected && 'bg-primary-50/60',
          className,
        )}
      >
        <Avatar name={candidate.name} src={candidate.avatarUrl} size="md" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-body-sm font-semibold text-fg">{candidate.name}</p>
            <span className="shrink-0 text-caption font-medium tabular-nums text-fg-muted">{candidate.fitScore}</span>
          </div>
          <p className="truncate text-caption text-fg-muted">
            {candidate.title} · {candidate.company}
          </p>
        </div>
      </button>
    );
  }

  return (
    <Card interactive={!!onClick} onClick={onClick} className={cn('flex flex-col gap-4', selected && 'ring-2 ring-brand', className)}>
      <div className="flex items-start gap-3">
        <Avatar name={candidate.name} src={candidate.avatarUrl} size="lg" />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate font-serif text-h4 font-medium text-fg">{candidate.name}</p>
              <p className="truncate text-body-sm text-fg-muted">{candidate.title}</p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-surface-sunken px-2 py-1 text-body-sm font-semibold tabular-nums text-fg">
              <Star className="size-3.5 text-accent" />
              {candidate.fitScore}
            </span>
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-caption text-fg-subtle">
            <span className="inline-flex items-center gap-1">
              <Building2 className="size-3" />
              {candidate.company}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3" />
              {candidate.location}
            </span>
          </div>
        </div>
      </div>

      <p className="line-clamp-2 text-body-sm text-fg-muted">{candidate.summary}</p>

      <div className="flex flex-wrap items-center gap-1.5">
        <Badge variant="brand" size="sm">
          {candidate.seniority}
        </Badge>
        {stage && (
          <Badge variant="outline" size="sm" dot>
            {stage.label}
          </Badge>
        )}
        {candidate.diverse && (
          <Badge variant="accent" size="sm">
            Diversity slate
          </Badge>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-border pt-3 text-caption text-fg-subtle">
        <span>{candidate.tenureYears}y tenure</span>
        <span className="font-medium text-fg-muted">{formatCompactCurrency(candidate.compensation)} comp</span>
      </div>
    </Card>
  );
}

export { fitTone };
