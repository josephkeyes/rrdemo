import { Briefcase, GraduationCap, FileText, Download, ThumbsUp, ThumbsDown, Minus } from 'lucide-react';
import { cn } from '@/lib/cn';
import { formatCompactCurrency } from '@/lib/format';
import { Card, CardHeader } from '../data-display/Card';
import { Timeline } from '../data-display/Timeline';
import { LeadershipRadar, CompensationChart } from '../data-display/Charts';
import { Scorecard, type ScorecardCriterion } from '../data-display/Scorecard';
import { ProgressBar } from '../foundations/Progress';
import { Avatar } from '../foundations/Avatar';
import { Badge } from '../foundations/Badge';
import { Divider } from '../foundations/Divider';
import type { CompetencyScore, CompensationRecord } from '@/types';

/* ----------------------------- ExperienceTimeline ----------------------------- */

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  period: string;
  description?: string;
  current?: boolean;
}

export function ExperienceTimeline({ entries }: { entries: ExperienceEntry[] }) {
  return (
    <Timeline
      items={entries.map((e) => ({
        id: e.id,
        title: e.role,
        subtitle: e.company,
        meta: e.period,
        tone: e.current ? 'brand' : 'neutral',
        icon: <Briefcase className="size-4" />,
        body: e.description,
      }))}
    />
  );
}

/* -------------------------------- EducationBlock ------------------------------- */

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  year: string;
}

export function EducationBlock({ entries }: { entries: EducationEntry[] }) {
  return (
    <ul className="flex flex-col gap-4">
      {entries.map((e) => (
        <li key={e.id} className="flex gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-md bg-surface-sunken text-fg-subtle">
            <GraduationCap className="size-4" />
          </span>
          <div>
            <p className="text-body-sm font-semibold text-fg">{e.institution}</p>
            <p className="text-body-sm text-fg-muted">{e.degree}</p>
            <p className="text-caption text-fg-subtle">{e.year}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/* --------------------------------- ResumeViewer -------------------------------- */

export function ResumeViewer({ fileName = 'Resume.pdf', onDownload }: { fileName?: string; onDownload?: () => void }) {
  return (
    <Card padding="none" className="overflow-hidden">
      <div className="flex items-center justify-between border-b border-border bg-surface-sunken px-4 py-3">
        <span className="inline-flex items-center gap-2 text-body-sm font-medium text-fg">
          <FileText className="size-4 text-fg-subtle" />
          {fileName}
        </span>
        <button
          onClick={onDownload}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-body-sm text-brand hover:bg-primary-50"
        >
          <Download className="size-4" />
          Download
        </button>
      </div>
      <div className="grid h-72 place-items-center bg-neutral-100 text-center">
        <div className="space-y-2">
          <FileText className="mx-auto size-10 text-fg-subtle" />
          <p className="text-body-sm text-fg-subtle">Document preview</p>
        </div>
      </div>
    </Card>
  );
}

/* ------------------------------ AssessmentSummary ------------------------------ */

export function AssessmentSummary({ criteria }: { criteria: ScorecardCriterion[] }) {
  return (
    <Card>
      <CardHeader eyebrow="Leadership Assessment" title="Assessment Summary" className="mb-5" />
      <Scorecard criteria={criteria} />
    </Card>
  );
}

/* --------------------------- InterviewFeedbackPanel ---------------------------- */

export interface InterviewFeedback {
  id: string;
  interviewer: string;
  role: string;
  recommendation: 'advance' | 'hold' | 'pass';
  rating: number; // 0-5
  comment: string;
  date: string;
}

const recMeta = {
  advance: { label: 'Advance', icon: <ThumbsUp className="size-3.5" />, variant: 'success' as const },
  hold: { label: 'Hold', icon: <Minus className="size-3.5" />, variant: 'warning' as const },
  pass: { label: 'Pass', icon: <ThumbsDown className="size-3.5" />, variant: 'error' as const },
};

export function InterviewFeedbackPanel({ feedback }: { feedback: InterviewFeedback[] }) {
  return (
    <div className="flex flex-col gap-4">
      {feedback.map((f) => {
        const meta = recMeta[f.recommendation];
        return (
          <Card key={f.id} className="flex flex-col gap-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <Avatar name={f.interviewer} size="md" />
                <div>
                  <p className="text-body-sm font-semibold text-fg">{f.interviewer}</p>
                  <p className="text-caption text-fg-subtle">{f.role}</p>
                </div>
              </div>
              <Badge variant={meta.variant} size="sm">
                {meta.icon}
                {meta.label}
              </Badge>
            </div>
            <div className="flex items-center gap-0.5" aria-label={`Rating ${f.rating} of 5`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className={cn('text-body-sm', i < f.rating ? 'text-accent' : 'text-neutral-300')}>
                  ★
                </span>
              ))}
            </div>
            <p className="text-body-sm text-fg-muted">{f.comment}</p>
            <p className="text-caption text-fg-subtle">{f.date}</p>
          </Card>
        );
      })}
    </div>
  );
}

/* ------------------------------ CompensationHistory ---------------------------- */

export function CompensationHistory({ records }: { records: CompensationRecord[] }) {
  const latest = records[records.length - 1];
  const total = latest ? latest.base + latest.bonus + latest.equity : 0;
  return (
    <Card>
      <CardHeader
        eyebrow="Compensation"
        title="Compensation History"
        action={
          <div className="text-right">
            <p className="text-caption text-fg-subtle">Current total</p>
            <p className="text-h4 font-semibold tabular-nums text-fg">{formatCompactCurrency(total)}</p>
          </div>
        }
        className="mb-4"
      />
      <CompensationChart data={records} />
    </Card>
  );
}

/* --------------------------- LeadershipCompetencyChart ------------------------- */

export function LeadershipCompetencyChart({ data }: { data: CompetencyScore[] }) {
  return (
    <Card>
      <CardHeader eyebrow="Competency Profile" title="Leadership Competencies" className="mb-2" />
      <LeadershipRadar data={data} />
    </Card>
  );
}

/* -------------------------- SuccessionReadinessPanel --------------------------- */

export interface SuccessionReadinessProps {
  readiness: 'ready-now' | 'ready-1-2' | 'ready-3-5' | 'emerging';
  potential: number; // 0-100
  riskOfLoss: 'low' | 'medium' | 'high';
  notes?: string;
}

const readinessMeta = {
  'ready-now': { label: 'Ready Now', tone: 'success' as const, value: 100 },
  'ready-1-2': { label: 'Ready in 1–2 years', tone: 'brand' as const, value: 70 },
  'ready-3-5': { label: 'Ready in 3–5 years', tone: 'warning' as const, value: 40 },
  emerging: { label: 'Emerging', tone: 'warning' as const, value: 20 },
};

const riskMeta = {
  low: { label: 'Low', variant: 'success' as const },
  medium: { label: 'Medium', variant: 'warning' as const },
  high: { label: 'High', variant: 'error' as const },
};

export function SuccessionReadinessPanel({ readiness, potential, riskOfLoss, notes }: SuccessionReadinessProps) {
  const r = readinessMeta[readiness];
  return (
    <Card className="flex flex-col gap-5">
      <CardHeader eyebrow="Succession Planning" title="Succession Readiness" />
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-md border border-border bg-surface-sunken/40 p-4">
          <p className="text-caption text-fg-subtle">Readiness</p>
          <p className="mt-1 text-body-lg font-semibold text-fg">{r.label}</p>
        </div>
        <div className="rounded-md border border-border bg-surface-sunken/40 p-4">
          <p className="text-caption text-fg-subtle">Risk of loss</p>
          <Badge variant={riskMeta[riskOfLoss].variant} className="mt-1.5">
            {riskMeta[riskOfLoss].label}
          </Badge>
        </div>
      </div>
      <ProgressBar label="Leadership potential" value={potential} tone={r.tone} showValue />
      {notes && (
        <>
          <Divider />
          <p className="text-body-sm text-fg-muted">{notes}</p>
        </>
      )}
    </Card>
  );
}
