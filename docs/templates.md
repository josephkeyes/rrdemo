# Page Templates

Six production-grade screens plus a live design-system reference, all wired into the demo app via
React Router (`src/App.tsx`) and backed by mock data in `src/data/mock.ts`. They double as
reference implementations for composing the library.

| Route | File | Template |
| --- | --- | --- |
| `/dashboard` | `templates/ExecutiveSearchDashboard.tsx` | Executive Search Dashboard |
| `/searches/:id` | `templates/SearchAssignmentWorkspace.tsx` | Search Assignment Workspace |
| `/candidates/:id` | `templates/CandidateDetailPage.tsx` | Candidate Detail |
| `/assessments` | `templates/LeadershipAssessmentDashboard.tsx` | Leadership Assessment Dashboard |
| `/client-portal` | `templates/ClientPortal.tsx` | Client Portal |
| `/intelligence` | `templates/TalentIntelligencePortal.tsx` | Talent Intelligence Portal |
| `/design-system` | `templates/DesignSystemShowcase.tsx` | Design System reference |

---

## Executive Search Dashboard

Firmwide practice view. Demonstrates `DashboardShell`, `MetricCard` + `Sparkline`,
`PipelineFunnel`, `ActivityFeed`, a grid of `SearchAssignmentCard`s, and diversity / time-to-
shortlist `ProgressBar`s.

## Search Assignment Workspace

The mandate command center. Tabs (`SectionTabs`) for **Client Brief**, **Market Map** (`Heatmap`),
**Target List** (the enterprise `DataTable` with selection, expansion, and bulk email),
**Pipeline** (drag-and-drop `PipelineBoard`), **Interviews** (`InterviewScheduler`), and
**Shortlist**. Header metrics via `MetricCard`; stakeholder votes via `StakeholderReviewPanel`.

## Candidate Detail {#candidate-detail}

`MasterDetail`-style split: a filterable compact candidate list beside a full profile. The detail
pane uses `CandidateProfileHeader`, `CandidateStageTracker`, and tabs for Overview, Experience,
Assessment (`Scorecard` + `LeadershipRadar` + `BenchmarkMatrix`), Interviews
(`InterviewFeedbackPanel`), Compensation (`CompensationHistory`), and Succession
(`SuccessionReadinessPanel`).

## Leadership Assessment Dashboard

Competency radar, peer `BenchmarkMatrix`, psychometric summary bars, an assessment `Scorecard`,
and panel reviews. Header includes a candidate `Select`.

## Client Portal

The external, confidential client view. Search progress `Stepper` + `ProgressBar`, shortlisted
`CandidateCard`s, a milestone `Timeline`, the `InterviewScheduler`, and an inverse-variant
"contact your consultant" card.

## Talent Intelligence Portal

Internal market intelligence. KPI `MetricCard`s, a `SegmentedControl`-switched
`TrendChart` / `CompensationChart`, competitor-hiring `Heatmap`, and a `DataTable` of recent
competitor hires.

## Design System reference

A living gallery: color swatches, the type scale, buttons, badges/avatars/status, form controls,
and elevation/radius tokens — the fastest way to see every primitive in context.

---

## Reusing a template

Templates are plain components. Copy one, swap the mock data import for your data source (or
props), and keep the composition. Because everything below the template is built from tokenized,
controlled components, the result themes and adapts automatically.

```tsx
// Example: parameterize the dashboard with live data
export function ExecutiveSearchDashboard({ mandates, metrics, activity }: DashboardData) {
  // …same composition, real data
}
```
