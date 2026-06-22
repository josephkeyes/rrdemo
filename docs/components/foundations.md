# Foundations

Primitive building blocks. Import from `@/components/foundations` (or the package root).

---

## Button

```tsx
import { Button } from '@/components/foundations';
import { Plus, ArrowRight } from 'lucide-react';

<Button>Primary</Button>
<Button variant="secondary" size="lg">Secondary</Button>
<Button variant="destructive">Delete</Button>
<Button leadingIcon={<Plus />}>New mandate</Button>
<Button trailingIcon={<ArrowRight />} variant="tertiary">Continue</Button>
<Button loading>Saving…</Button>
<Button fullWidth>Block button</Button>
```

| Prop | Type | Default |
| --- | --- | --- |
| `variant` | `primary \| secondary \| tertiary \| ghost \| destructive \| accent-outline` | `primary` |
| `size` | `sm \| md \| lg \| xl` | `md` |
| `loading` | `boolean` | `false` (shows spinner, disables) |
| `leadingIcon` / `trailingIcon` | `ReactNode` | — |
| `fullWidth` | `boolean` | `false` |
| …native `<button>` props | | |

The `buttonVariants` CVA map is exported for composition (e.g. styling an anchor as a button —
see `LinkButton`).

---

## IconButton

Icon-only button. **`label` is required** for accessibility.

```tsx
import { IconButton } from '@/components/foundations';
import { Search } from 'lucide-react';

<IconButton label="Search" variant="secondary"><Search /></IconButton>
```

| Prop | Type | Default |
| --- | --- | --- |
| `label` | `string` (required) | — |
| `variant` | `primary \| secondary \| ghost \| destructive` | `ghost` |
| `size` | `sm \| md \| lg` | `md` |
| `loading` | `boolean` | — |

---

## TextLink & LinkButton

```tsx
import { TextLink, LinkButton } from '@/components/foundations';

<TextLink href="/candidates/123">View profile</TextLink>
<TextLink href="https://example.com" external>External</TextLink> {/* adds ↗ + target=_blank */}
<LinkButton href="/new" variant="primary">Start search</LinkButton>
```

`TextLink` variants: `default | subtle | accent`. `LinkButton` shares `buttonVariants`.

---

## Badge & Tag

```tsx
import { Badge, Tag } from '@/components/foundations';

<Badge variant="success">Active</Badge>
<Badge variant="warning" dot>On hold</Badge>
<Badge variant="accent" size="sm">Diversity slate</Badge>
<Tag onRemove={() => removeFilter('ops')}>Operations</Tag>
```

`Badge` variants: `neutral | brand | accent | success | warning | error | info | outline`,
sizes `sm | md | lg`, optional `dot`.
`Tag` is a removable chip; pass `onRemove` to show the dismiss button.

---

## Avatar & AvatarGroup

```tsx
import { Avatar, AvatarGroup } from '@/components/foundations';

<Avatar name="Eleanor Whitfield" src={url} size="lg" status="online" />
<AvatarGroup people={[{ name: 'A B' }, { name: 'C D', src }]} max={4} size="sm" />
```

`Avatar` derives initials from `name` when no `src`; sizes `xs → 2xl`; `shape` `circle | square`;
optional `status` (`online | away | offline`). `AvatarGroup` overlaps avatars with a `+N` chip.

---

## StatusDot

```tsx
import { StatusDot } from '@/components/foundations';

<StatusDot status="success" label="Confirmed" />
<StatusDot status="warning" pulse />
```

`status`: `success | warning | error | info | neutral | brand`. Optional `label` and `pulse`.

---

## Divider

```tsx
import { Divider } from '@/components/foundations';

<Divider />
<Divider orientation="vertical" />
<Divider label="OR" />
```

---

## Tooltip

Requires a `Tooltip.Provider` near the app root (see Getting Started).

```tsx
import { Tooltip } from '@/components/foundations';

<Tooltip content="Understated, premium motion" side="top">
  <IconButton label="Info"><Info /></IconButton>
</Tooltip>
```

---

## ProgressBar

```tsx
import { ProgressBar } from '@/components/foundations';

<ProgressBar value={68} tone="brand" label="Search progress" showValue />
<ProgressBar value={3} max={5} tone="success" size="sm" />
```

`tone`: `brand | accent | success | warning | error`. Optional `label`, `showValue`, `size`.

---

## Skeleton & Spinner

```tsx
import { Skeleton, Spinner } from '@/components/foundations';

<Skeleton className="h-8 w-48" />
<Skeleton lines={3} />        {/* multi-line paragraph placeholder */}
<Spinner size="md" label="Loading candidates" />
```
