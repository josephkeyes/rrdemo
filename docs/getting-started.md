# Getting Started

## Run the demo app

```bash
npm install
npm run dev        # http://localhost:5173
```

The demo app boots into the **Executive Search Dashboard**. Use the left navigation or press
**⌘K / Ctrl-K** to jump between the six page templates and the live Design System reference.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server for the demo app |
| `npm run build` | Type-check + build the demo app to `dist-app/` |
| `npm run build:lib` | Build the distributable library to `dist/` (ESM + CJS + types) |
| `npm run pack:lib` | Build the library **and** produce a `.tgz` tarball in `release/` |
| `npm run preview` | Preview the built demo app |
| `npm run typecheck` | Type-check without emitting |

## Importing components (inside this repo)

The path alias `@` maps to `src/`. Import from the top-level barrel:

```tsx
import { Button, Card, DataTable, CandidateCard, DashboardShell } from '@/components';
import { palette } from '@/tokens';
import { useTheme } from '@/hooks';
import { formatCompactCurrency } from '@/lib/format';
```

## A minimal screen

```tsx
import { Page, PageHeader } from '@/components/layouts';
import { Button, Badge } from '@/components/foundations';
import { Card, CardHeader, MetricCard } from '@/components/data-display';
import { WorkspaceGrid } from '@/components/layouts';
import { Plus } from 'lucide-react';

export function Example() {
  return (
    <Page>
      <PageHeader
        eyebrow="Executive Search"
        title="Practice Dashboard"
        description="Firmwide view of open mandates and candidate flow."
        actions={<Button leadingIcon={<Plus />}>New mandate</Button>}
      />
      <WorkspaceGrid columns={3} gap="md" className="mt-8">
        <MetricCard label="Open mandates" value="14" delta={8} />
        <MetricCard label="Active candidates" value="312" delta={12} />
        <MetricCard label="Placements YTD" value="47" delta={-4} />
      </WorkspaceGrid>
    </Page>
  );
}
```

## Required global setup

Two things must exist once at the app root:

1. **The token stylesheet** — `src/styles/globals.css` imports `tokens.css` (the CSS variables)
   and Tailwind's layers. It is imported in `src/main.tsx`.
2. **A Tooltip provider** — wrap the tree in Radix's `Tooltip.Provider` (already done in
   `main.tsx`) so `Tooltip` and tooltip-backed components work.

```tsx
// src/main.tsx
import * as Tooltip from '@radix-ui/react-tooltip';
import './styles/globals.css';

<Tooltip.Provider delayDuration={200}>
  <App />
</Tooltip.Provider>;
```

When **consuming the published package** instead, see [Packaging & Distribution](./packaging.md)
for the equivalent setup (Tailwind preset + `tokens.css` import).
