# Agent Instructions — RRA Advisory Design System

Instructions for AI agents (Bolt.new, Cursor, etc.) building applications **with** this design
system. Follow these to produce output that matches the system precisely.

## Framework & stack (do not deviate)

- Build with **React 18 + TypeScript** and **TailwindCSS 3**. Do not introduce Vue, Angular,
  Svelte, CSS-in-JS, or styled-components.
- Use the system's components instead of hand-rolling primitives. Underlying tech: Radix UI
  (accessibility), Class Variance Authority (variants), lucide-react (icons), TanStack Table
  (tables), Recharts (charts), React Hook Form + Zod (forms), react-day-picker + date-fns (dates).

## How to consume the library

Components are imported from the package root (or `@/components` in-repo):

```tsx
import { Button, Card, DataTable, CandidateCard, DashboardShell } from '@rra/design-system';
```

Three setup steps are required once per app (see `docs/getting-started.md` / `docs/packaging.md`):

1. Add the Tailwind preset: `presets: [rraPreset]` from `@rra/design-system/tailwind-preset`, and
   include the package's `dist` in Tailwind `content`.
2. Import the token stylesheet once: `import '@rra/design-system/tokens.css'`.
3. Wrap the tree in a Radix `Tooltip.Provider`.

## Reference components by their exported name

Prefer the system's named components over generic markup. Examples:

- Buttons → `Button` / `IconButton` (icon-only requires a `label`), never a bare `<button>`.
- Metrics → `MetricCard`; tables → `DataTable`; KPIs grid → `WorkspaceGrid`.
- Page chrome → `AppShell` + `Page` + `PageHeader` + `Section`, or `DashboardShell`.
- Forms → wrap every control in `Field` (it wires label/hint/error/aria).
- Candidate UI → `CandidateCard`, `CandidateProfileHeader`, profile panels.
- Recruiting flows → `PipelineBoard`, `Stepper`, `ApprovalFlow`, `InterviewScheduler`, `OfferApprovalModal`.

The full catalog with signatures is in `llms-full.txt` and `docs/components/*`.

## Styling rules

- Use **semantic role tokens**, never raw hex or arbitrary values, so theming and dark mode work:
  `bg-canvas`, `bg-surface`, `text-fg`, `text-fg-muted`, `border-border`, `bg-brand`, `ring-ring`.
  Use the raw palette (`primary-*`, `gold`, etc.) only for chart series or intentional decoration.
- Respect the type scale (`text-h1`, `text-body`, `.text-eyebrow`) and the 8-pt spacing grid.
- Use `font-serif` only for executive/profile highlights; everything else is `font-sans`.
- Keep motion calm: `duration-fast|base|slow` (150/220/320ms). No bouncy or flashy animation.
- To customize a component, pass `className` (it is merged safely) and `variant`/`size` props —
  do not fork or re-implement the component.

## Dark mode & theming

- Dark mode is **class-based**: toggle `.dark` on `<html>`. Use the `useTheme()` hook (it persists
  to localStorage and syncs the class); `TopNav` exposes `theme` / `onToggleTheme` props.
- Re-skin by overriding `--color-*` CSS variables, not by editing components.

## What is NOT part of the library (do not treat as API)

These are **demo/showcase only**. Do not import them as if they were library components, and do
not copy their mock data into production:

- `src/App.tsx`, `src/main.tsx` — demo app shell and entry
- `src/templates/**` — example page compositions (use them as patterns to copy, not as exports)
- `src/data/**` — mock data

The published library surface is defined by `src/index.ts` (components, tokens, hooks, utils,
types). Nothing else.

## Accessibility (required, WCAG AA)

- Every icon-only control needs an accessible label (`IconButton label="…"`).
- Wrap form controls in `Field`; never leave inputs without an associated label.
- Never convey status with color alone — pair it with an icon or text (the `Badge`/`StatusDot`
  components already do this).
- Preserve keyboard operability and visible focus; don't remove the focus ring.

## Theme & scope

- This repo represents **one coherent design system** (one font system, one palette, one
  framework). Do not mix in components or tokens from other design systems.
- There are currently **no deprecated components** to avoid.

## When unsure

Consult, in order: `llms.txt` (index) → `llms-full.txt` (condensed reference) →
`docs/` (full guides). Reference components by name and be specific about what to change.
