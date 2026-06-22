# Layouts

Page chrome and composition primitives. Import from `@/components/layouts`.

---

## AppShell

Top-level application frame: sticky `TopNav` + optional `SideNav` + scrollable main area.

```tsx
import { AppShell } from '@/components/layouts';

<AppShell topNav={<TopNav … />} sideNav={<SideNav … />}>
  <Routes>…</Routes>
</AppShell>
```

The side nav is hidden below `md` automatically.

---

## Page, PageHeader, Section

Content containers with RRA's generous margins.

```tsx
import { Page, PageHeader, Section } from '@/components/layouts';

<Page width="content">  {/* full | content (1440px) | reading (760px) */}
  <PageHeader
    eyebrow="Executive Search"
    title="Practice Dashboard"
    description="Firmwide view of open mandates."
    breadcrumbs={<Breadcrumbs items={…} />}
    actions={<Button>New mandate</Button>}
    tabs={<SectionTabs … />}
  />

  <Section eyebrow="In progress" title="Active Searches"
           actions={<Button variant="tertiary" size="sm">View all</Button>}>
    …
  </Section>
</Page>
```

---

## DashboardShell

Convenience composition: a `PageHeader` + an optional filter bar + a spaced body. Accepts all
`PageHeader` props plus `filterBar` and `children`.

```tsx
import { DashboardShell } from '@/components/layouts';

<DashboardShell
  eyebrow="Talent Intelligence"
  title="Market & Compensation Insights"
  description="Internal intelligence on leadership turnover and comp."
  actions={<Button variant="secondary">Export</Button>}
  filterBar={<><DateRangePicker … /><Select … /></>}
>
  {/* metric cards, charts, tables */}
</DashboardShell>
```

---

## SplitView

Fixed-width side column + fluid main column (stacks on mobile).

```tsx
import { SplitView } from '@/components/layouts';

<SplitView leftWidth="sm" left={<Filters />} right={<Results />} />
```

`leftWidth`: `sm | md | lg`.

---

## MasterDetail

The canonical recruiting workspace: a scrollable list pane beside a detail pane.

```tsx
import { MasterDetail } from '@/components/layouts';

<MasterDetail
  list={<CandidateList />}
  detail={<CandidateDetail />}
  detailOpenOnMobile={false}
/>
```

---

## WorkspaceGrid

Responsive dashboard grid (1 col → 2 cols → N cols).

```tsx
import { WorkspaceGrid } from '@/components/layouts';

<WorkspaceGrid columns={4} gap="md">
  <MetricCard … /><MetricCard … /><MetricCard … /><MetricCard … />
</WorkspaceGrid>

<WorkspaceGrid columns={12}>
  <div className="lg:col-span-8">…</div>
  <div className="lg:col-span-4">…</div>
</WorkspaceGrid>
```

`columns`: `2 | 3 | 4 | 12`. `gap`: `sm | md | lg`.

---

## ReportLayout

Editorial, print-friendly report with an optional sticky table of contents.

```tsx
import { ReportLayout } from '@/components/layouts';

<ReportLayout
  title="Global CHRO Turnover Index"
  subtitle="Leadership transitions across listed companies, 2026."
  meta={<span>Published Jun 2026 · 24 min read</span>}
  toc={[{ id: 'summary', label: 'Summary' }, { id: 'methodology', label: 'Methodology' }]}
>
  <section id="summary">…</section>
</ReportLayout>
```
