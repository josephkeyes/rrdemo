import { Check } from 'lucide-react';
import { cn } from '@/lib/cn';
import { PIPELINE_STAGES, type PipelineStage } from '@/types';

export interface Step {
  id: string;
  label: string;
  description?: string;
}

export interface StepperProps {
  steps: Step[];
  currentStep: number;
  orientation?: 'horizontal' | 'vertical';
  onStepClick?: (index: number) => void;
  className?: string;
}

export function Stepper({ steps, currentStep, orientation = 'horizontal', onStepClick, className }: StepperProps) {
  const vertical = orientation === 'vertical';
  return (
    <ol className={cn('flex', vertical ? 'flex-col gap-0' : 'items-start gap-2', className)}>
      {steps.map((step, i) => {
        const complete = i < currentStep;
        const active = i === currentStep;
        return (
          <li key={step.id} className={cn('flex', vertical ? 'gap-3 pb-6 last:pb-0' : 'flex-1 flex-col gap-2')}>
            <div className={cn('flex items-center gap-2', vertical && 'flex-col')}>
              <button
                disabled={!onStepClick}
                onClick={() => onStepClick?.(i)}
                className={cn(
                  'relative z-[1] grid size-8 shrink-0 place-items-center rounded-full border-2 text-body-sm font-semibold transition-colors',
                  complete && 'border-brand bg-brand text-brand-fg',
                  active && 'border-brand bg-surface text-brand',
                  !complete && !active && 'border-border-strong bg-surface text-fg-subtle',
                  onStepClick && 'cursor-pointer',
                )}
                aria-current={active ? 'step' : undefined}
              >
                {complete ? <Check className="size-4" /> : i + 1}
              </button>
              {!vertical && i < steps.length - 1 && (
                <span className={cn('h-0.5 flex-1 rounded-full', complete ? 'bg-brand' : 'bg-border')} />
              )}
              {vertical && i < steps.length - 1 && (
                <span className={cn('w-0.5 flex-1 rounded-full', complete ? 'bg-brand' : 'bg-border')} />
              )}
            </div>
            <div className={cn(vertical && 'pt-0.5')}>
              <p className={cn('text-body-sm font-medium', active || complete ? 'text-fg' : 'text-fg-muted')}>
                {step.label}
              </p>
              {step.description && <p className="text-caption text-fg-subtle">{step.description}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/* ----------------------------- CandidateStageTracker --------------------------- */

export interface CandidateStageTrackerProps {
  currentStage: PipelineStage;
  onStageClick?: (stage: PipelineStage) => void;
  className?: string;
}

/** Compact chevron tracker showing a candidate's position in the pipeline. */
export function CandidateStageTracker({ currentStage, onStageClick, className }: CandidateStageTrackerProps) {
  const currentIndex = PIPELINE_STAGES.findIndex((s) => s.id === currentStage);
  return (
    <div className={cn('flex flex-wrap items-center gap-1', className)}>
      {PIPELINE_STAGES.map((stage, i) => {
        const done = i < currentIndex;
        const active = i === currentIndex;
        return (
          <button
            key={stage.id}
            disabled={!onStageClick}
            onClick={() => onStageClick?.(stage.id)}
            className={cn(
              'rounded-md px-2.5 py-1 text-caption font-medium transition-colors',
              active && 'bg-brand text-brand-fg',
              done && 'bg-primary-50 text-primary-800',
              !done && !active && 'bg-surface-sunken text-fg-subtle',
              onStageClick && 'hover:opacity-90',
            )}
          >
            {stage.label}
          </button>
        );
      })}
    </div>
  );
}

/* ---------------------------------- ApprovalFlow ------------------------------- */

export interface ApprovalStep {
  id: string;
  approver: string;
  role: string;
  status: 'approved' | 'pending' | 'rejected' | 'waiting';
  date?: string;
}

const approvalMeta = {
  approved: { label: 'Approved', dot: 'bg-success', text: 'text-success' },
  rejected: { label: 'Rejected', dot: 'bg-error', text: 'text-error' },
  pending: { label: 'Pending', dot: 'bg-warning animate-pulse', text: 'text-warning' },
  waiting: { label: 'Waiting', dot: 'bg-neutral-300', text: 'text-fg-subtle' },
};

export function ApprovalFlow({ steps, className }: { steps: ApprovalStep[]; className?: string }) {
  return (
    <ol className={cn('flex flex-col gap-0', className)}>
      {steps.map((step, i) => {
        const meta = approvalMeta[step.status];
        return (
          <li key={step.id} className="relative flex gap-3 pb-5 last:pb-0">
            {i < steps.length - 1 && <span className="absolute left-[5px] top-4 h-full w-px bg-border" aria-hidden />}
            <span className={cn('z-[1] mt-1 size-2.5 shrink-0 rounded-full', meta.dot)} />
            <div className="flex flex-1 items-start justify-between gap-3">
              <div>
                <p className="text-body-sm font-medium text-fg">{step.approver}</p>
                <p className="text-caption text-fg-subtle">{step.role}</p>
              </div>
              <div className="text-right">
                <p className={cn('text-body-sm font-medium', meta.text)}>{meta.label}</p>
                {step.date && <p className="text-caption text-fg-subtle">{step.date}</p>}
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
