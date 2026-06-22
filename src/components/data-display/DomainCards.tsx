import { Building2, MapPin, Briefcase, Users, Clock, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import { formatCompactCurrency } from '@/lib/format';
import { Card } from './Card';
import { Avatar, AvatarGroup } from '../foundations/Avatar';
import { Badge } from '../foundations/Badge';
import { ProgressBar } from '../foundations/Progress';
import { StatusDot } from '../foundations/StatusDot';
import type { SearchMandate, MandateStatus } from '@/types';

const mandateStatusMeta: Record<MandateStatus, { label: string; status: 'success' | 'warning' | 'neutral' | 'info' }> = {
  active: { label: 'Active', status: 'success' },
  kickoff: { label: 'Kickoff', status: 'info' },
  'on-hold': { label: 'On Hold', status: 'warning' },
  closed: { label: 'Closed', status: 'neutral' },
};

/* ------------------------------ ProfileCard (people) --------------------------- */

export interface ProfileCardProps {
  name: string;
  title: string;
  org?: string;
  location?: string;
  avatarUrl?: string;
  tags?: string[];
  className?: string;
  onClick?: () => void;
}

export function ProfileCard({ name, title, org, location, avatarUrl, tags, className, onClick }: ProfileCardProps) {
  return (
    <Card interactive={!!onClick} onClick={onClick} className={cn('flex items-start gap-4', className)}>
      <Avatar name={name} src={avatarUrl} size="lg" />
      <div className="min-w-0 flex-1">
        <p className="truncate font-serif text-h4 font-medium text-fg">{name}</p>
        <p className="truncate text-body-sm text-fg-muted">{title}</p>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-caption text-fg-subtle">
          {org && (
            <span className="inline-flex items-center gap-1">
              <Building2 className="size-3" />
              {org}
            </span>
          )}
          {location && (
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3" />
              {location}
            </span>
          )}
        </div>
        {tags && tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {tags.map((t) => (
              <Badge key={t} variant="outline" size="sm">
                {t}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}

/* --------------------------------- CompanyCard --------------------------------- */

export interface CompanyCardProps {
  name: string;
  industry: string;
  location: string;
  employees?: string;
  openRoles?: number;
  logoUrl?: string;
  className?: string;
}

export function CompanyCard({ name, industry, location, employees, openRoles, logoUrl, className }: CompanyCardProps) {
  return (
    <Card className={cn('flex flex-col gap-4', className)}>
      <div className="flex items-center gap-3">
        <span className="grid size-12 place-items-center overflow-hidden rounded-md border border-border bg-surface-sunken">
          {logoUrl ? (
            <img src={logoUrl} alt="" className="size-full object-cover" />
          ) : (
            <Building2 className="size-5 text-fg-subtle" />
          )}
        </span>
        <div className="min-w-0">
          <p className="truncate font-semibold text-fg">{name}</p>
          <p className="truncate text-body-sm text-fg-muted">{industry}</p>
        </div>
      </div>
      <dl className="grid grid-cols-3 gap-2 border-t border-border pt-3 text-center">
        <div>
          <dt className="text-caption text-fg-subtle">Location</dt>
          <dd className="mt-0.5 text-body-sm font-medium text-fg">{location}</dd>
        </div>
        <div>
          <dt className="text-caption text-fg-subtle">Size</dt>
          <dd className="mt-0.5 text-body-sm font-medium text-fg">{employees ?? '—'}</dd>
        </div>
        <div>
          <dt className="text-caption text-fg-subtle">Open Roles</dt>
          <dd className="mt-0.5 text-body-sm font-medium text-fg">{openRoles ?? 0}</dd>
        </div>
      </dl>
    </Card>
  );
}

/* ----------------------------- SearchAssignmentCard ---------------------------- */

export interface SearchAssignmentCardProps {
  mandate: SearchMandate;
  team?: { name: string; src?: string }[];
  onClick?: () => void;
  className?: string;
}

export function SearchAssignmentCard({ mandate, team, onClick, className }: SearchAssignmentCardProps) {
  const meta = mandateStatusMeta[mandate.status];
  return (
    <Card interactive={!!onClick} onClick={onClick} className={cn('group flex flex-col gap-4', className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-eyebrow text-accent">{mandate.ref}</span>
            <StatusDot status={meta.status} label={meta.label} />
          </div>
          <h3 className="mt-1 truncate font-serif text-h4 font-medium text-fg">{mandate.role}</h3>
          <p className="truncate text-body-sm text-fg-muted">{mandate.client}</p>
        </div>
        <ArrowUpRight className="size-4 shrink-0 text-fg-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-caption text-fg-subtle">
        <span className="inline-flex items-center gap-1">
          <Briefcase className="size-3" />
          {mandate.industry}
        </span>
        <span className="inline-flex items-center gap-1">
          <MapPin className="size-3" />
          {mandate.location}
        </span>
        <span className="inline-flex items-center gap-1">
          <Clock className="size-3" />
          {mandate.daysOpen}d open
        </span>
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between text-caption">
          <span className="text-fg-muted">Search progress</span>
          <span className="font-medium tabular-nums text-fg">{mandate.progress}%</span>
        </div>
        <ProgressBar value={mandate.progress} tone="brand" size="sm" />
      </div>

      <div className="flex items-center justify-between border-t border-border pt-3">
        <div className="flex items-center gap-4 text-body-sm">
          <span className="inline-flex items-center gap-1.5 text-fg-muted">
            <Users className="size-4" />
            <span className="font-medium text-fg">{mandate.candidatesInPipeline}</span> in pipeline
          </span>
          <span className="text-fg-muted">
            <span className="font-medium text-fg">{mandate.shortlisted}</span> shortlisted
          </span>
        </div>
        {team && team.length > 0 && <AvatarGroup people={team} size="xs" max={3} />}
      </div>

      <p className="text-caption text-fg-subtle">
        Est. fee {formatCompactCurrency(mandate.feeEstimate)} · Lead {mandate.leadConsultant.name}
      </p>
    </Card>
  );
}
