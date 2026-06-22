# @rra/design-system

A Russell Reynolds–inspired enterprise design system & component library for executive search
tooling — premium, restrained, high-trust, and fully functional.

React · TypeScript · TailwindCSS · Radix UI · CVA · lucide · TanStack Table · Recharts.

## Install

```bash
npm install @rra/design-system
# peers: react, react-dom (>=18). tailwindcss (>=3.4) to use the preset.
```

## Setup

```ts
// tailwind.config.ts
import rraPreset from '@rra/design-system/tailwind-preset';

export default {
  presets: [rraPreset],
  content: [
    './src/**/*.{ts,tsx}',
    './node_modules/@rra/design-system/dist/**/*.{js,mjs,cjs}',
  ],
};
```

```ts
// app entry
import '@rra/design-system/tokens.css';
```

## Use

```tsx
import { Button, Card, MetricCard, DataTable, CandidateCard } from '@rra/design-system';
import * as Tooltip from '@radix-ui/react-tooltip';

export default function App() {
  return (
    <Tooltip.Provider>
      <Card>
        <MetricCard label="Open mandates" value="14" delta={8} />
        <Button variant="primary">New mandate</Button>
      </Card>
    </Tooltip.Provider>
  );
}
```

## What's included

- **Foundations:** Button, IconButton, Badge, Tag, Avatar, StatusDot, Tooltip, Progress,
  Skeleton, Spinner, Divider, links
- **Forms:** Field, Input, Textarea, Select, Combobox, MultiSelect, SearchInput, DatePicker,
  Currency/Percentage/Phone inputs, Slider, Checkbox, Radio, Switch, Toggle, FileUpload
- **Overlays:** Modal, Drawer/SlideOver, Popover, Dropdown, CommandPalette, ContextMenu
- **Data display:** Card, MetricCard, an enterprise DataTable (sort/filter/select/resize/
  paginate/expand/CSV/saved views), charts, PipelineFunnel, Heatmap, Scorecard, Timeline,
  ActivityFeed, domain cards
- **Navigation & layouts:** TopNav, SideNav, MegaMenu, Breadcrumbs, tabs, AppShell,
  DashboardShell, SplitView, MasterDetail, WorkspaceGrid, ReportLayout
- **Domain:** candidate profile suite, recruiting workflows (pipeline board, stepper, approval
  flow, interview scheduler, offer approval), and an executive-search toolkit
- **Tokens & hooks:** the full token set (`palette`, `fontSize`, `spacing`, …), `useTheme`,
  `useLocalStorage`, `useDebouncedValue`, `useMediaQuery`, `cn()`, formatting helpers

## Theming

Class-based dark mode (`useTheme()` toggles `.dark`) and tokenized roles
(`bg-surface`, `text-fg`, `bg-brand`, …). Re-skin by overriding `--color-*` variables.

Full documentation lives in the source repository's `docs/` folder.
