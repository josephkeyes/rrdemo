# Data Display

Cards, the enterprise table, charts, and recruiting-specific visualizations. Import from
`@/components/data-display`.

---

## Card

```tsx
import { Card, CardHeader, CardContent, CardFooter } from '@/components/data-display';

<Card variant="default" padding="md">
  <CardHeader eyebrow="Pipeline" title="Candidate Funnel" description="This quarter"
              action={<Button size="sm" variant="tertiary">View all</Button>} />
  <CardContent>…</CardContent>
  <CardFooter>…</CardFooter>
</Card>

<Card interactive onClick={open}>Clickable card</Card>
<Card variant="inverse">Navy panel with light text</Card>
```

`variant`: `default | elevated | outline | ghost | inverse`. `padding`: `none | sm | md | lg`.
`interactive` adds hover/focus affordances.

---

## MetricCard

KPI tile with trend delta and optional sparkline.

```tsx
import { MetricCard, Sparkline } from '@/components/data-display';
import { Briefcase } from 'lucide-react';

<MetricCard
  label="Open mandates"
  value="14"
  delta={8}                         // signed; green up / red down
  invertDelta={false}               // set true when "down is good" (e.g. time-to-fill)
  icon={<Briefcase />}
  chart={<Sparkline data={[{ value: 8 }, { value: 12 }, { value: 14 }]} />}
  footnote="Across 9 practices"
/>
```

---

## DataTable (enterprise)

A TanStack Table–powered grid. See the dedicated [DataTable guide](../data-table.md) for full
detail. Capabilities: sorting, global filter, row selection + bulk actions, column visibility
(persisted as saved views), column resizing, pagination, row expansion, and CSV export.

```tsx
import { DataTable } from '@/components/data-display';
import type { ColumnDef } from '@tanstack/react-table';

const columns: ColumnDef<Candidate>[] = [
  { accessorKey: 'name', header: 'Candidate' },
  { accessorKey: 'company', header: 'Company' },
  { accessorKey: 'fitScore', header: 'Fit', cell: ({ getValue }) => <b>{String(getValue())}</b> },
];

<DataTable
  data={candidates}
  columns={columns}
  storageKey="target-list"          // persists column visibility ("saved view")
  enableSelection
  renderSubRow={(row) => <Notes candidate={row} />}
  bulkActions={(selected, clear) => (
    <Button size="sm" onClick={clear}>Email {selected.length}</Button>
  )}
  onRowClick={(row) => open(row)}
  density="comfortable"             // comfortable | compact
/>
```

Key props: `data`, `columns`, `storageKey`, `enableSelection`, `enableGlobalFilter`,
`enableColumnVisibility`, `enablePagination`, `pageSize`, `renderSubRow`, `bulkActions`,
`onRowClick`, `toolbar`, `emptyState`, `density`.

---

## Charts

Recharts-based, themed with the RRA palette.

```tsx
import { CompensationChart, LeadershipRadar, TrendChart, Sparkline } from '@/components/data-display';

<CompensationChart data={compensationData} />        {/* stacked base/bonus/equity by year */}
<LeadershipRadar data={competencyData} />            {/* candidate vs peer benchmark */}
<TrendChart
  data={[{ label: 'Q1', CEO: 12, CFO: 18 }]}
  dataKeys={[{ key: 'CEO', label: 'CEO' }, { key: 'CFO', label: 'CFO' }]}
/>
<Sparkline data={[{ value: 8 }, { value: 12 }]} tone="success" />
```

Data shapes (`CompensationRecord`, `CompetencyScore`) come from `@/types`.

---

## PipelineFunnel

```tsx
import { PipelineFunnel } from '@/components/data-display';

<PipelineFunnel
  stages={[
    { label: 'Identified', count: 142 },
    { label: 'Contacted', count: 86 },
    { label: 'Shortlist', count: 8 },
  ]}
/>
```

Renders proportional bars with stage-over-stage conversion percentages.

---

## Heatmap

```tsx
import { Heatmap } from '@/components/data-display';

<Heatmap
  rows={['North America', 'EMEA', 'APAC']}
  columns={['Board', 'C-Suite', 'EVP']}
  values={[[72, 88, 64], [58, 70, 52], [44, 60, 46]]}   // 0–100
  formatValue={(v) => `${v}`}
/>
```

Intensity interpolates toward navy; cells have tooltips and are focusable.

---

## Scorecard & BenchmarkMatrix

```tsx
import { Scorecard, BenchmarkMatrix } from '@/components/data-display';

<Scorecard
  criteria={[
    { label: 'Strategic Leadership', score: 88, weight: 3, note: 'Strong systems thinker' },
    { label: 'Execution', score: 94, weight: 3 },
  ]}
/>   {/* computes a weighted overall fit ring */}

<BenchmarkMatrix competencies={competencyData} />  {/* candidate vs benchmark vs delta table */}
```

---

## Timeline & ActivityFeed

```tsx
import { Timeline, ActivityFeed } from '@/components/data-display';
import { Briefcase } from 'lucide-react';

<Timeline items={[
  { id: '1', title: 'COO', subtitle: 'Meridian', meta: '2020 – Present', tone: 'brand', icon: <Briefcase /> },
]} />

<ActivityFeed items={activities} /> {/* ActivityItem[] from @/types: note/interview/stage-change/email/document/assessment */}
```

---

## Domain cards

```tsx
import { ProfileCard, CompanyCard, SearchAssignmentCard } from '@/components/data-display';

<ProfileCard name="Eleanor Whitfield" title="Senior Partner" org="RRA" location="New York"
             tags={['CEO', 'Board']} onClick={open} />

<CompanyCard name="Meridian Industrial" industry="Industrial" location="Chicago"
             employees="12,000" openRoles={3} />

<SearchAssignmentCard mandate={mandate} team={[{ name: 'A B' }]} onClick={open} />
```

`SearchAssignmentCard` takes a `SearchMandate` (`@/types`) and renders ref, status, progress,
pipeline counts, team avatars, and fee — the canonical mandate summary card.
