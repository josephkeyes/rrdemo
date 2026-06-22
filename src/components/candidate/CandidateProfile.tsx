import { Mail, Phone, MapPin, Building2, Linkedin, Star } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Avatar } from '../foundations/Avatar';
import { Badge } from '../foundations/Badge';
import { Button } from '../foundations/Button';
import { PIPELINE_STAGES, type Candidate } from '@/types';

export interface CandidateProfileHeaderProps {
  candidate: Candidate;
  actions?: React.ReactNode;
  className?: string;
}

/** Editorial candidate header — serif name, contact rail, status. */
export function CandidateProfileHeader({ candidate, actions, className }: CandidateProfileHeaderProps) {
  const stage = PIPELINE_STAGES.find((s) => s.id === candidate.stage);
  return (
    <div className={cn('flex flex-col gap-6 md:flex-row md:items-start md:justify-between', className)}>
      <div className="flex items-start gap-5">
        <Avatar name={candidate.name} src={candidate.avatarUrl} size="2xl" />
        <div className="space-y-2">
          <div>
            <h1 className="font-serif text-h1 font-medium tracking-tight text-fg">{candidate.name}</h1>
            <p className="text-body-lg text-fg-muted">
              {candidate.title} · {candidate.company}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-body-sm text-fg-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-4 text-fg-subtle" />
              {candidate.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Building2 className="size-4 text-fg-subtle" />
              {candidate.tenureYears} years tenure
            </span>
            <a href={`mailto:${candidate.email}`} className="inline-flex items-center gap-1.5 hover:text-fg">
              <Mail className="size-4 text-fg-subtle" />
              {candidate.email}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="size-4 text-fg-subtle" />
              {candidate.phone}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <Badge variant="brand">{candidate.seniority}</Badge>
            {stage && <Badge variant="outline" dot>{stage.label}</Badge>}
            {candidate.diverse && <Badge variant="accent">Diversity slate</Badge>}
            {candidate.tags.map((t) => (
              <Badge key={t} variant="neutral" size="sm">
                {t}
              </Badge>
            ))}
          </div>
        </div>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-3">
        <div className="flex items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3">
          <Star className="size-5 text-accent" />
          <div>
            <p className="text-caption text-fg-subtle">Overall fit</p>
            <p className="text-h3 font-semibold leading-none tabular-nums text-fg">{candidate.fitScore}</p>
          </div>
        </div>
        {actions ?? (
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" leadingIcon={<Linkedin />}>
              LinkedIn
            </Button>
            <Button size="sm">Advance stage</Button>
          </div>
        )}
      </div>
    </div>
  );
}
