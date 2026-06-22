# Navigation

Import from `@/components/navigation`.

---

## TopNav

The application top bar: wordmark, command/search trigger, theme toggle, notifications, and a
user menu.

```tsx
import { TopNav } from '@/components/navigation';

<TopNav
  user={{ name: 'Eleanor Whitfield', email: 'e@rra.com', role: 'Senior Partner' }}
  theme={theme}
  onToggleTheme={toggleTheme}
  notificationCount={3}
  onToggleSidebar={() => setCollapsed((c) => !c)}
  onOpenCommand={() => setPaletteOpen(true)}
/>
```

The `Wordmark` component is also exported (`<Wordmark inverse />` for navy backgrounds).

---

## SideNav

Primary navigation with grouped sections, active indicator, badges, and a collapsed (icon-only)
mode that shows tooltips.

```tsx
import { SideNav, type NavSection } from '@/components/navigation';
import { LayoutDashboard, Users } from 'lucide-react';

const sections: NavSection[] = [
  {
    label: 'Workspace',
    items: [
      { id: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard />, onClick: () => nav('/dashboard') },
      { id: '/candidates', label: 'Candidates', icon: <Users />, badge: 312, onClick: () => nav('/candidates') },
    ],
  },
];

<SideNav sections={sections} activeId="/dashboard" collapsed={collapsed} footer={<Settings />} />
```

Each `NavItem`: `{ id, label, icon, badge?, href?, onClick? }`.

---

## MegaMenu

Editorial mega-menu modeled on the RRA capability/expertise navigation.

```tsx
import { MegaMenu } from '@/components/navigation';

<MegaMenu
  trigger="Capabilities"
  columns={[
    { heading: 'Search', items: [{ label: 'CEO & Board', description: 'Top-team search', onClick }] },
    { heading: 'Succession', items: [{ label: 'CEO Succession', onClick }] },
  ]}
  featured={<div>Promoted content</div>}
/>
```

---

## Breadcrumbs

```tsx
import { Breadcrumbs } from '@/components/navigation';

<Breadcrumbs items={[{ label: 'Searches', href: '/searches' }, { label: 'RRA-2026-0142' }]} />
```

The last item renders as the current page (`aria-current="page"`).

---

## SectionTabs & VerticalTabs

Radix-tabs based, with an understated underline (or pill) indicator and optional counts.

```tsx
import { SectionTabs, VerticalTabs, TabsContent } from '@/components/navigation';

<SectionTabs
  defaultValue="overview"
  appearance="underline"            // underline | pill
  items={[
    { value: 'overview', label: 'Overview' },
    { value: 'interviews', label: 'Interviews', count: 3 },
  ]}
>
  <TabsContent value="overview">…</TabsContent>
  <TabsContent value="interviews">…</TabsContent>
</SectionTabs>

<VerticalTabs items={items} defaultValue="profile">…</VerticalTabs>
```

---

## StickySubnav

Sticky in-page section nav for long detail/profile pages.

```tsx
import { StickySubnav } from '@/components/navigation';

<StickySubnav
  items={[{ id: 'bio', label: 'Bio' }, { id: 'experience', label: 'Experience' }]}
  activeId={section}
  onSelect={setSection}
  actions={<Button size="sm">Advance</Button>}
/>
```
