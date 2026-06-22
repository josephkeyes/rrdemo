# Overlays

Radix-backed overlays with focus management, `Esc` to close, and calm motion. Import from
`@/components/overlays`.

---

## Modal

```tsx
import { Modal } from '@/components/overlays';
import { Button } from '@/components/foundations';

const [open, setOpen] = useState(false);

<Modal
  open={open}
  onOpenChange={setOpen}
  title="Confirm action"
  description="This cannot be undone."
  size="md"                       // sm | md | lg | xl
  footer={
    <>
      <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
      <Button onClick={() => setOpen(false)}>Confirm</Button>
    </>
  }
>
  <p className="text-body text-fg-muted">Body content…</p>
</Modal>
```

Low-level parts (`ModalRoot`, `ModalTrigger`, `ModalClose`) are exported for trigger-based usage.

---

## Drawer / SlideOver

Same component, exported under both names. Slides from a side or the bottom.

```tsx
import { Drawer } from '@/components/overlays';

<Drawer
  open={open}
  onOpenChange={setOpen}
  side="right"                    // right | left | bottom
  size="md"                       // sm | md | lg | xl
  title="Refine candidates"
  description="Structured filters."
  footer={<Button>Apply</Button>}
>
  {/* filter controls */}
</Drawer>
```

---

## Popover

```tsx
import { Popover, PopoverRoot, PopoverTrigger, PopoverContent } from '@/components/overlays';

// convenience form
<Popover trigger={<Button>Options</Button>} align="end">
  <div className="p-2">…</div>
</Popover>

// composable form
<PopoverRoot>
  <PopoverTrigger asChild><Button>Open</Button></PopoverTrigger>
  <PopoverContent align="start">…</PopoverContent>
</PopoverRoot>
```

---

## Dropdown menu

Composable Radix dropdown with styled parts.

```tsx
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuCheckboxItem, DropdownMenuLabel, DropdownMenuSeparator,
} from '@/components/overlays';

<DropdownMenu>
  <DropdownMenuTrigger asChild><Button variant="secondary">Actions</Button></DropdownMenuTrigger>
  <DropdownMenuContent align="end">
    <DropdownMenuLabel>Manage</DropdownMenuLabel>
    <DropdownMenuItem onSelect={advance}>Advance stage</DropdownMenuItem>
    <DropdownMenuCheckboxItem checked={pinned} onCheckedChange={setPinned}>Pin</DropdownMenuCheckboxItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem className="text-error">Remove</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

Also exported: `DropdownMenuRadioGroup`, `DropdownMenuRadioItem`, `DropdownMenuSub`,
`DropdownMenuSubTrigger`, `DropdownMenuSubContent`, `DropdownMenuGroup`.

---

## CommandPalette (⌘K)

```tsx
import { CommandPalette, useCommandPalette } from '@/components/overlays';
import { Users, LayoutDashboard } from 'lucide-react';

const { open, setOpen } = useCommandPalette(); // registers ⌘K / Ctrl-K

<CommandPalette
  open={open}
  onOpenChange={setOpen}
  items={[
    { id: 'dash', label: 'Go to Dashboard', group: 'Navigate', icon: <LayoutDashboard />, onSelect: () => nav('/dashboard') },
    { id: 'c1',   label: 'Katherine Voss',  group: 'Candidates', icon: <Users />, keywords: 'COO Meridian', onSelect: () => nav('/candidates/c1') },
  ]}
/>
```

Each `CommandItem`: `{ id, label, group?, icon?, shortcut?, keywords?, onSelect }`. Fully keyboard
driven (↑/↓, Enter, Esc), with grouping and fuzzy text filtering.

---

## ContextMenu

Right-click menu, dismissed on `Esc` / outside click.

```tsx
import { ContextMenu } from '@/components/overlays';
import { Star, Trash2 } from 'lucide-react';

<ContextMenu
  options={[
    { id: 'shortlist', label: 'Add to shortlist', icon: <Star />, onSelect: shortlist },
    { id: 'remove', label: 'Remove', icon: <Trash2 />, destructive: true, separatorBefore: true, onSelect: remove },
  ]}
>
  <CandidateCard candidate={c} />
</ContextMenu>
```
