# Workflow Components

Process and pipeline components for recruiting flows. Import from `@/components/workflows`.

---

## Stepper

```tsx
import { Stepper } from '@/components/workflows';

<Stepper
  currentStep={3}
  orientation="horizontal"        // horizontal | vertical
  onStepClick={setStep}           // optional → makes steps clickable
  steps={[
    { id: 'kickoff', label: 'Kickoff & Brief', description: 'Completed May 14' },
    { id: 'mapping', label: 'Market Mapping' },
    { id: 'shortlist', label: 'Shortlist' },
  ]}
/>
```

---

## CandidateStageTracker

Compact chevron tracker for a candidate's position in the recruiting pipeline (uses the shared
`PIPELINE_STAGES` from `@/types`).

```tsx
import { CandidateStageTracker } from '@/components/workflows';

<CandidateStageTracker currentStage="interviewing" onStageClick={setStage} />
```

---

## ApprovalFlow

Vertical approval chain with per-step status.

```tsx
import { ApprovalFlow } from '@/components/workflows';

<ApprovalFlow steps={[
  { id: '1', approver: 'Lead Consultant', role: 'Search lead', status: 'approved', date: 'Jun 12' },
  { id: '2', approver: 'Practice Head', role: 'Approver', status: 'pending' },
  { id: '3', approver: 'Finance', role: 'Fee approval', status: 'waiting' },
]} />
```

`status`: `approved | pending | rejected | waiting`.

---

## PipelineBoard & Kanban

A drag-and-drop board. `PipelineBoard` is the recruiting-specific wrapper that groups candidates
by stage; `Kanban` is the generic engine.

```tsx
import { PipelineBoard, Kanban } from '@/components/workflows';

// Recruiting pipeline
<PipelineBoard
  candidates={candidates}
  onMove={(candidateId, stage) => updateStage(candidateId, stage)}
  onCardClick={open}
/>

// Generic board
<Kanban
  columns={[{ id: 'todo', label: 'To do', items: tasks }]}
  getId={(t) => t.id}
  renderCard={(t) => <TaskCard task={t} />}
  onMove={(itemId, columnId) => move(itemId, columnId)}
/>
```

Cards are draggable when `onMove` is provided; columns show counts and an empty state.

---

## InterviewScheduler

Day-grouped interview list plus an available-slot picker.

```tsx
import { InterviewScheduler, type Interview } from '@/components/workflows';

<InterviewScheduler
  interviews={interviews}                 // Interview[]
  slots={['09:00', '10:30', '13:00']}
  onSchedule={() => createInterview(slot)}
/>
```

`Interview`: `{ id, candidate, candidateAvatar?, role, date, time, duration, mode: 'video' | 'onsite', panel, status: 'confirmed' | 'tentative' | 'requested' }`.

---

## StakeholderReviewPanel

```tsx
import { StakeholderReviewPanel, type StakeholderVote } from '@/components/workflows';

<StakeholderReviewPanel votes={[
  { id: '1', name: 'Client CEO', role: 'Decision maker', vote: 'endorse', comment: 'Strong fit.' },
  { id: '2', name: 'Board Chair', role: 'Approver', vote: 'pending' },
]} />
```

`vote`: `endorse | neutral | object | pending`. The header summarizes endorsements.

---

## OfferApprovalModal

```tsx
import { OfferApprovalModal } from '@/components/workflows';

<OfferApprovalModal
  open={open}
  onOpenChange={setOpen}
  candidateName="Grace Yamamoto"
  role="Chief Financial Officer"
  compensation={{ base: 850000, bonus: 780000, equity: 1010000 }}
  approvals={approvalSteps}        // ApprovalStep[]
  onApprove={approve}
  onReject={requestChanges}
/>
```

Shows the proposed compensation breakdown plus the `ApprovalFlow` chain, with approve / request-
changes / cancel actions.
