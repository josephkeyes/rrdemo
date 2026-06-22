# RRA Advisory Design System — Documentation

A Russell Reynolds–inspired, fully functional enterprise design system and component library
for executive search tooling. This folder is the **complete documentation set**: tokens,
theming, accessibility, every component category, page templates, and packaging.

> Visual personality: premium · restrained · high-trust · editorial · institutional.
> Built for executive recruiting, leadership assessment, succession planning, and client portals.

---

## Start here

| Guide | What it covers |
| --- | --- |
| [Getting Started](./getting-started.md) | Install, run the demo app, import components |
| [Design Tokens](./design-tokens.md) | Color, typography, spacing, radius, elevation, motion |
| [Theming & Dark Mode](./theming.md) | Semantic tokens, dark mode, re-skinning, the Tailwind preset |
| [Accessibility](./accessibility.md) | WCAG AA patterns, keyboard nav, focus, ARIA |
| [Page Templates](./templates.md) | The six ready-made application screens |
| [Packaging & Distribution](./packaging.md) | Building the `.tgz` tarball and consuming the library |

## Component reference

| Category | Components |
| --- | --- |
| [Foundations](./components/foundations.md) | Button, IconButton, Link, Badge, Tag, Avatar, StatusDot, Divider, Tooltip, Progress, Skeleton, Spinner |
| [Forms](./components/forms.md) | Field, Input, Textarea, Select, Combobox, MultiSelect, SearchInput, DatePicker, number inputs, Slider, Checkbox, Radio, Switch, Toggle, FileUpload |
| [Overlays](./components/overlays.md) | Modal, Drawer/SlideOver, Popover, Dropdown, CommandPalette, ContextMenu |
| [Data Display](./components/data-display.md) | Card, MetricCard, **DataTable**, charts, PipelineFunnel, Heatmap, Scorecard, BenchmarkMatrix, Timeline, ActivityFeed, domain cards |
| [Navigation](./components/navigation.md) | TopNav, SideNav, MegaMenu, Breadcrumbs, SectionTabs, VerticalTabs, StickySubnav |
| [Layouts](./components/layouts.md) | AppShell, DashboardShell, SplitView, MasterDetail, WorkspaceGrid, ReportLayout, Page, PageHeader, Section |
| [Candidate](./components/candidate.md) | CandidateCard, CandidateProfileHeader, ExperienceTimeline, EducationBlock, AssessmentSummary, InterviewFeedbackPanel, CompensationHistory, LeadershipCompetencyChart, SuccessionReadinessPanel |
| [Workflows](./components/workflows.md) | Stepper, ApprovalFlow, CandidateStageTracker, PipelineBoard/Kanban, InterviewScheduler, StakeholderReviewPanel, OfferApprovalModal |
| [Search](./components/search.md) | CandidateSearchBar, FilterDrawer, SavedSearchDropdown, BooleanSearchBuilder, SenioritySelector, SkillsTaxonomyPicker, LocationRadiusSelector, TalentPoolSelector |

---

## Conventions used across the library

- **Single import surface** — everything is re-exported from `@/components` (in-app) or the
  package root (when consumed as a library).
- **CVA variants** — visually-varied components expose a `variant` and `size` prop and export
  their variant map (e.g. `buttonVariants`) for composition.
- **`className` escape hatch** — every component merges an optional `className` via `cn()`
  (clsx + tailwind-merge), so any utility can be overridden safely.
- **Semantic tokens** — components never hard-code hex values; they use role tokens
  (`bg-surface`, `text-fg`, `border-border`, `bg-brand`…) so theming "just works".
- **Controlled by default** — interactive components take `value`/`onChange` (or
  `open`/`onOpenChange`) so they slot into any state management approach.

See [Getting Started](./getting-started.md) to begin.
