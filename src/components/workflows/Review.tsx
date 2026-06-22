import { Check, X, Minus } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Card } from '../data-display/Card';
import { Avatar } from '../foundations/Avatar';
import { Badge } from '../foundations/Badge';
import { Button } from '../foundations/Button';
import { Modal } from '../overlays/Modal';
import { ApprovalFlow, type ApprovalStep } from './Stepper';
import { formatCompactCurrency } from '@/lib/format';

/* --------------------------- StakeholderReviewPanel ---------------------------- */

export interface StakeholderVote {
  id: string;
  name: string;
  role: string;
  avatarUrl?: string;
  vote: 'endorse' | 'neutral' | 'object' | 'pending';
  comment?: string;
}

const voteMeta = {
  endorse: { label: 'Endorse', icon: <Check className="size-3.5" />, variant: 'success' as const },
  object: { label: 'Object', icon: <X className="size-3.5" />, variant: 'error' as const },
  neutral: { label: 'Neutral', icon: <Minus className="size-3.5" />, variant: 'neutral' as const },
  pending: { label: 'Awaiting', icon: <Minus className="size-3.5" />, variant: 'outline' as const },
};

export function StakeholderReviewPanel({ votes, className }: { votes: StakeholderVote[]; className?: string }) {
  const endorsed = votes.filter((v) => v.vote === 'endorse').length;
  return (
    <Card className={cn('flex flex-col gap-4', className)}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-eyebrow text-accent">Stakeholder Review</p>
          <p className="text-body-sm text-fg-muted">
            {endorsed} of {votes.length} endorsements
          </p>
        </div>
      </div>
      <ul className="flex flex-col divide-y divide-border">
        {votes.map((v) => {
          const meta = voteMeta[v.vote];
          return (
            <li key={v.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
              <Avatar name={v.name} src={v.avatarUrl} size="md" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-body-sm font-semibold text-fg">{v.name}</p>
                  <Badge size="sm" variant={meta.variant}>
                    {meta.icon}
                    {meta.label}
                  </Badge>
                </div>
                <p className="text-caption text-fg-subtle">{v.role}</p>
                {v.comment && <p className="mt-1 text-body-sm text-fg-muted">{v.comment}</p>}
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

/* ------------------------------ OfferApprovalModal ----------------------------- */

export interface OfferApprovalModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  candidateName: string;
  role: string;
  compensation: { base: number; bonus: number; equity: number };
  approvals: ApprovalStep[];
  onApprove?: () => void;
  onReject?: () => void;
}

export function OfferApprovalModal({
  open,
  onOpenChange,
  candidateName,
  role,
  compensation,
  approvals,
  onApprove,
  onReject,
}: OfferApprovalModalProps) {
  const total = compensation.base + compensation.bonus + compensation.equity;
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Offer Approval"
      description={`${candidateName} · ${role}`}
      size="md"
      footer={
        <>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={onReject}>
            Request changes
          </Button>
          <Button onClick={onApprove}>Approve offer</Button>
        </>
      }
    >
      <div className="flex flex-col gap-6">
        <div className="rounded-lg border border-border bg-surface-sunken/40 p-4">
          <p className="text-eyebrow text-fg-subtle">Proposed compensation</p>
          <p className="mt-1 text-h3 font-semibold tabular-nums text-fg">{formatCompactCurrency(total)}</p>
          <dl className="mt-3 grid grid-cols-3 gap-3 border-t border-border pt-3 text-center text-body-sm">
            <div>
              <dt className="text-caption text-fg-subtle">Base</dt>
              <dd className="font-medium tabular-nums text-fg">{formatCompactCurrency(compensation.base)}</dd>
            </div>
            <div>
              <dt className="text-caption text-fg-subtle">Bonus</dt>
              <dd className="font-medium tabular-nums text-fg">{formatCompactCurrency(compensation.bonus)}</dd>
            </div>
            <div>
              <dt className="text-caption text-fg-subtle">Equity</dt>
              <dd className="font-medium tabular-nums text-fg">{formatCompactCurrency(compensation.equity)}</dd>
            </div>
          </dl>
        </div>
        <div>
          <p className="mb-3 text-eyebrow text-accent">Approval chain</p>
          <ApprovalFlow steps={approvals} />
        </div>
      </div>
    </Modal>
  );
}
