# RRA Advisory — Enterprise Design System

A Russell Reynolds–inspired, **fully functional** enterprise design system and component
library for executive search tooling. Built for rapid internal prototyping (Bolt.new,
internal CRMs, client portals, talent-intelligence dashboards) with a premium, restrained,
high-trust visual language.

> **Quality bar:** McKinsey internal tooling · Russell Reynolds client portal · retained
> search CRM · board advisory platform. _Not_ a startup SaaS template.

---

## Quick start

```bash
npm install
npm run dev       # start the Vite dev server (http://localhost:5173)
npm run build     # type-check + build the demo app (→ dist-app/)
npm run build:lib # build the distributable library (→ dist/)
npm run pack:lib  # build the library AND emit a .tgz tarball (→ release/)
npm run preview   # preview the production build
npm run typecheck
```

Everything is pre-wired: open the app and use the left navigation (or press **⌘K / Ctrl-K**)
to move between the six page templates and the live Design System reference.

## Documentation

Full documentation lives in [`docs/`](./docs/README.md):

- [Getting Started](./docs/getting-started.md) · [Design Tokens](./docs/design-tokens.md) ·
  [Theming & Dark Mode](./docs/theming.md) · [Accessibility](./docs/accessibility.md)
- Component reference: [Foundations](./docs/components/foundations.md),
  [Forms](./docs/components/forms.md), [Overlays](./docs/components/overlays.md),
  [Data Display](./docs/components/data-display.md), [Navigation](./docs/components/navigation.md),
  [Layouts](./docs/components/layouts.md), [Candidate](./docs/components/candidate.md),
  [Workflows](./docs/components/workflows.md), [Search](./docs/components/search.md)
- [DataTable deep dive](./docs/data-table.md) · [Page Templates](./docs/templates.md) ·
  [Packaging & Distribution](./docs/packaging.md)

For AI tools (Bolt.new, Cursor, …), the repo also ships [`llms.txt`](./llms.txt) /
[`llms-full.txt`](./llms-full.txt) (condensed, machine-readable docs) and
[`AGENTS.md`](./AGENTS.md) (build conventions & constraints).

## Use as a package (consumer)

Install the package into your app:

```bash
npm install @rra/design-system
# or from a built tarball:  npm install ./release/rra-design-system-1.0.0.tgz
```

Add the shipped Tailwind preset and import the token stylesheet once:

```ts
// tailwind.config.ts
import rraPreset from '@rra/design-system/tailwind-preset';
export default {
  presets: [rraPreset],
  content: ['./src/**/*.{ts,tsx}', './node_modules/@rra/design-system/dist/**/*.{js,mjs,cjs}'],
};
```

```ts
// app entry — token CSS variables + dark theme
import '@rra/design-system/tokens.css';
```

Then use components (peers: `react`, `react-dom` ≥18; wrap the tree in a Radix `Tooltip.Provider`):

```tsx
import { Button, Card, MetricCard, DataTable } from '@rra/design-system';
```

See [Packaging & Distribution](./docs/packaging.md) for the complete consumer setup.

### Build the tarball (maintainers)

```bash
npm run pack:lib
# → release/rra-design-system-1.0.0.tgz
```

---

## Tech stack

| Concern | Library |
| --- | --- |
| UI | React 18 + TypeScript |
| Styling | TailwindCSS 3 (token-driven config) |
| Variants | Class Variance Authority (CVA) |
| Primitives / a11y | Radix UI |
| Icons | lucide-react |
| Motion | Framer Motion + CSS keyframes |
| Tables | TanStack Table v8 |
| Forms | React Hook Form + Zod |
| Charts | Recharts |
| Dates | react-day-picker + date-fns |

---

## Architecture

```
src/
├─ tokens/            # design tokens (colors, typography, spacing, radius, elevation, motion)
├─ styles/            # tokens.css (CSS vars + dark mode) + globals.css
├─ lib/               # cn(), formatting helpers
├─ hooks/             # useTheme, useLocalStorage, useDebouncedValue, useMediaQuery…
├─ types/             # executive-search domain types
├─ data/              # mock enterprise data
├─ components/
│  ├─ foundations/    # Button, IconButton, Link, Badge, Tag, Avatar, StatusDot,
│  │                  #   Divider, Tooltip, Progress, Skeleton, Spinner
│  ├─ forms/          # Field, Input, Textarea, Select, Combobox, MultiSelect,
│  │                  #   SearchInput, DatePicker, DateRangePicker, Currency/Percentage/
│  │                  #   Phone inputs, Slider, Checkbox, Radio, Switch, Toggle, FileUpload
│  ├─ overlays/       # Modal, Drawer/SlideOver, Popover, Dropdown, CommandPalette, ContextMenu
│  ├─ data-display/   # Card, MetricCard, DataTable, Charts, PipelineFunnel, Heatmap,
│  │                  #   Scorecard, BenchmarkMatrix, Timeline, ActivityFeed, domain cards
│  ├─ navigation/     # TopNav, SideNav, MegaMenu, Breadcrumbs, SectionTabs, VerticalTabs, StickySubnav
│  ├─ layouts/        # AppShell, DashboardShell, SplitView, MasterDetail, WorkspaceGrid, ReportLayout
│  ├─ candidate/      # CandidateCard, CandidateProfile, Experience/Education, Assessment,
│  │                  #   InterviewFeedback, CompensationHistory, Competency, SuccessionReadiness
│  ├─ workflows/      # Stepper, ApprovalFlow, PipelineBoard/Kanban, InterviewScheduler,
│  │                  #   StakeholderReviewPanel, OfferApprovalModal, CandidateStageTracker
│  └─ search/         # CandidateSearchBar, FilterDrawer, SavedSearchDropdown, BooleanSearchBuilder,
│                     #   SenioritySelector, SkillsTaxonomyPicker, LocationRadiusSelector, TalentPoolSelector
└─ templates/         # 6 page templates + Design System showcase
```

Every folder exposes a barrel `index.ts`; import from the top-level barrel for convenience:

```tsx
import { Button, DataTable, CandidateCard, DashboardShell } from '@/components';
```

---

## Design tokens

Tokens live in `src/tokens/*` (typed, for programmatic use) and are mirrored as CSS variables
in `src/styles/tokens.css` for runtime theming. Tailwind consumes both in `tailwind.config.ts`.

- **Raw palette** (theme-independent, full alpha support): `bg-primary-900`, `text-neutral-500`,
  `text-gold`, `bg-success-soft`, …
- **Semantic role tokens** (flip in dark mode): `bg-canvas`, `bg-surface`, `bg-surface-sunken`,
  `text-fg`, `text-fg-muted`, `border-border`, `bg-brand`, `text-accent`, `ring-ring`, …
- **Typography**: `text-display-xl … text-caption`, plus the editorial `.text-eyebrow`
  all-caps label. Serif (`font-serif`) is reserved for executive/profile highlights.
- **Spacing**: 8-pt grid. **Radius**: minimal (`rounded-sm … rounded-2xl`, `rounded-pill`).
  **Elevation**: subtle (`shadow-sm … shadow-xl`). **Motion**: `duration-fast|base|slow`.

### Dark mode

Toggle the `dark` class on `<html>` (handled by `useTheme()` and the top-nav switch). Because
components use semantic role tokens, **no component code changes** are needed for theming.

### Re-skinning the system

Change brand identity in one place:

1. Edit raw hues in `src/tokens/colors.ts`.
2. Re-map semantic roles in `src/styles/tokens.css` (`--color-*`).
3. Adjust type/spacing/radius in `src/tokens/*`.

---

## Component patterns

- **CVA variants** — components like `Button` expose `variant` (`primary | secondary | tertiary |
  ghost | destructive`) and `size`, with states for `hover / active / loading / disabled /
  focus-visible`. Variant maps are exported (e.g. `buttonVariants`) for composition.
- **`cn()`** merges Tailwind classes with conflict resolution, so any component accepts a
  `className` override.
- **Forms** — wrap controls in `<Field label hint error required>`; it wires
  `label`, `aria-describedby`, and `aria-invalid` automatically. Pair with React Hook Form +
  Zod via `Controller` for validation, async loading, and error states.
- **DataTable** — the enterprise table supports sorting, global filter, row selection + bulk
  actions, column visibility (persisted as "saved views" in `localStorage`), column resizing,
  pagination, row expansion (`renderSubRow`), and CSV export.

```tsx
<DataTable
  data={candidates}
  columns={columns}
  storageKey="target-list"   // persists column visibility
  enableSelection
  renderSubRow={(c) => <CandidateNote candidate={c} />}
  bulkActions={(selected, clear) => <Button onClick={clear}>Email {selected.length}</Button>}
/>
```

---

## Page templates

| Route | Template |
| --- | --- |
| `/dashboard` | **Executive Search Dashboard** — mandates, candidate funnel, placements, diversity, activity |
| `/searches/:id` | **Search Assignment Workspace** — brief, market map, target list, pipeline board, interviews, shortlist |
| `/candidates/:id` | **Candidate Detail** — bio, career timeline, assessment, interviews, compensation, succession |
| `/assessments` | **Leadership Assessment Dashboard** — competency radar, benchmarking, psychometrics, panel reviews |
| `/client-portal` | **Client Portal** — search progress, shortlist, status timeline, interview schedule |
| `/intelligence` | **Talent Intelligence Portal** — turnover trends, comp benchmarks, competitor hiring |
| `/design-system` | **Design System reference** — tokens + component gallery |

---

## Accessibility (WCAG 2.1 AA)

- **Keyboard navigation** everywhere; overlays use Radix for focus trapping, `Esc` to close,
  and focus restoration. The command palette and context menu are fully keyboard-driven.
- **Visible focus** — a consistent 2px brand focus ring (`:focus-visible`) on all interactive
  elements, defined once in `globals.css`.
- **Semantic HTML & ARIA** — `nav`/`header`/`main`/`ol`/`table` landmarks; icon-only buttons
  require a `label` prop (`IconButton`); form controls are programmatically associated with
  their labels, hints, and errors; tables expose sortable headers.
- **Color & contrast** — text-on-surface combinations target ≥ 4.5:1; status is never conveyed
  by color alone (icons + text accompany semantic colors).
- **Motion** — durations are short (150–320ms) and easing is calm; honor `prefers-reduced-motion`
  in any custom animation you add.

---

## Extensibility notes

- **Add a component**: create it under the appropriate `components/*` folder, export a CVA
  variant map for its visual variants, accept `className`, and re-export from the folder barrel.
- **Add a token**: add to `src/tokens/*`, surface it in `tailwind.config.ts` (and `tokens.css`
  if it should theme), then use the utility class.
- **Theming for a sub-brand**: scope a new set of `--color-*` overrides under a wrapper class
  (like `.dark`) and toggle it on a subtree.
- **Domain models**: extend `src/types` and the mock data in `src/data/mock.ts`; swap mock data
  for live API calls without touching presentational components.

---

## Notes

- Mock data is illustrative and contains no real candidate information.
- Recharts/Radix/TanStack are split into separate vendor chunks (`vite.config.ts`) to keep the
  main bundle lean.
