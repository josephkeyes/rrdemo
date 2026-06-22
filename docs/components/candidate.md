# Candidate Components

Domain components for executive profiles. Import from `@/components/candidate`. Most consume the
`Candidate` type (and related shapes) from `@/types`.

---

## CandidateCard

```tsx
import { CandidateCard } from '@/components/candidate';

<CandidateCard candidate={candidate} onClick={open} />            {/* full card */}
<CandidateCard candidate={candidate} compact selected={isActive} onClick={select} /> {/* list row */}
```

The full card shows avatar, fit score, company/location, summary, seniority/stage/diversity
badges, tenure, and comp. The `compact` variant is a dense, selectable list row (ideal inside
`MasterDetail`).

---

## CandidateProfileHeader

Editorial profile header — serif name, contact rail, status badges, fit score, and actions.

```tsx
import { CandidateProfileHeader } from '@/components/candidate';

<CandidateProfileHeader
  candidate={candidate}
  actions={<Button>Advance</Button>}   // optional; defaults to LinkedIn + Advance
/>
```

---

## Profile panels

These compose into the Candidate Detail template's tabs.

```tsx
import {
  ExperienceTimeline, EducationBlock, ResumeViewer, AssessmentSummary,
  InterviewFeedbackPanel, CompensationHistory, LeadershipCompetencyChart,
  SuccessionReadinessPanel,
} from '@/components/candidate';
```

### ExperienceTimeline

```tsx
<ExperienceTimeline entries={[
  { id: 'e1', role: 'COO', company: 'Meridian', period: '2020 – Present', current: true, description: '…' },
]} />
```

### EducationBlock

```tsx
<EducationBlock entries={[{ id: '1', institution: 'HBS', degree: 'MBA', year: '2008' }]} />
```

### ResumeViewer

```tsx
<ResumeViewer fileName="K-Voss-CV.pdf" onDownload={download} />
```

### AssessmentSummary

```tsx
<AssessmentSummary criteria={[
  { label: 'Strategic Leadership', score: 88, weight: 3, note: 'Strong systems thinker' },
  { label: 'Execution', score: 94, weight: 3 },
]} />
```

### InterviewFeedbackPanel

```tsx
<InterviewFeedbackPanel feedback={[
  { id: 'f1', interviewer: 'Eleanor Whitfield', role: 'Lead', recommendation: 'advance',
    rating: 5, comment: 'Board-ready presence.', date: 'Jun 18, 2026' },
]} />
```

`recommendation`: `advance | hold | pass` (rendered with icon + colored badge); `rating` 0–5.

### CompensationHistory

```tsx
<CompensationHistory records={compensationData} /> {/* CompensationRecord[]: { year, base, bonus, equity } */}
```

### LeadershipCompetencyChart

```tsx
<LeadershipCompetencyChart data={competencyData} /> {/* CompetencyScore[]: { competency, score, benchmark } */}
```

### SuccessionReadinessPanel

```tsx
<SuccessionReadinessPanel
  readiness="ready-1-2"        // ready-now | ready-1-2 | ready-3-5 | emerging
  potential={82}               // 0–100
  riskOfLoss="medium"          // low | medium | high
  notes="Recommend a stretch P&L assignment and board exposure."
/>
```

---

See the [Candidate Detail template](../templates.md#candidate-detail) for how these compose into a
full tabbed page.
