# Design Tokens

Tokens are defined twice, intentionally:

- **TypeScript** (`src/tokens/*`) — typed values for programmatic use and the Tailwind preset.
- **CSS variables** (`src/styles/tokens.css`) — runtime, theme-aware role tokens that flip for
  dark mode.

Tailwind exposes both as utility classes via `tailwind.preset.ts`.

---

## Color

### Raw palette (theme-independent, full alpha support)

These never change with theme. Navy is always navy.

| Group | Classes | Notes |
| --- | --- | --- |
| Primary | `primary-50` … `primary-950` | Dominant institutional navy |
| Neutral | `neutral-50` … `neutral-900` | Warm, paper-like greys |
| Accent | `gold`, `gold-soft`, `sand`, `sage` | Premium accents, used sparingly |
| Semantic | `success`, `warning`, `error`, `info` (+ `-soft`) | Low-saturation status |

```tsx
<div className="bg-primary-900 text-neutral-50" />
<span className="text-gold" />
<div className="bg-success-soft text-success" />
<div className="bg-primary-700/40" />   {/* alpha modifiers work on raw palette */}
```

### Semantic role tokens (flip in dark mode)

Prefer these for anything structural — they are what make theming automatic.

| Role | Class examples |
| --- | --- |
| Surfaces | `bg-canvas`, `bg-surface`, `bg-surface-sunken`, `bg-surface-raised`, `bg-surface-inverse` |
| Text | `text-fg`, `text-fg-muted`, `text-fg-subtle`, `text-fg-on-inverse` |
| Borders | `border-border`, `border-border-strong`, `border-border-inverse` |
| Brand | `bg-brand`, `bg-brand-hover`, `bg-brand-active`, `text-brand-fg` |
| Accent | `text-accent`, `bg-accent-soft` |
| Focus | `ring-ring` |

> **Rule of thumb:** use **semantic** tokens for layout/structure (so dark mode works), and the
> **raw palette** when you need a specific hue or alpha (e.g. chart series, decorative gradients).

---

## Typography

Editorial hierarchy with tight heading tracking and generous line-heights.

- **Sans** (`font-sans`): Inter → Neue Haas Grotesk fallback — all UI.
- **Serif** (`font-serif`): Source Serif 4 → Georgia — executive/profile highlights only.

| Token | Size | Typical use |
| --- | --- | --- |
| `text-display-xl` | 72px | Marketing / hero |
| `text-display-lg` | 60px | Report titles |
| `text-display-md` | 48px | Section heroes |
| `text-h1` | 40px | Page titles |
| `text-h2` | 32px | Section titles |
| `text-h3` | 24px | Card group titles |
| `text-h4` | 20px | Card titles |
| `text-body-lg` | 18px | Lead paragraphs |
| `text-body` | 16px | Body |
| `text-body-sm` | 14px | Dense UI, tables |
| `text-caption` | 12px | Meta, helper text |
| `.text-eyebrow` | 12px caps | All-caps editorial label (signature RRA element) |

```tsx
<p className="text-eyebrow text-accent">Executive Search</p>
<h1 className="font-serif text-h1 text-fg">Katherine Voss</h1>
<p className="text-body text-fg-muted">Lead paragraph…</p>
```

---

## Spacing — 8-pt grid

Tailwind spacing utilities map to the grid: `p-1`=4px, `p-2`=8px, `p-3`=12px, `p-4`=16px,
`p-6`=24px, `p-8`=32px, `p-10`=40px, `p-12`=48px, `p-16`=64px, `p-20`=80px, `p-24`=96px,
`p-32`=128px. The system favors wide margins and content breathing room.

---

## Border radius — minimal

`rounded-sm` 4px · `rounded-md` 8px · `rounded-lg` 12px · `rounded-xl` 16px · `rounded-2xl` 20px ·
`rounded-pill` 999px. Restraint is intentional — institutional, not playful.

## Elevation — subtle

`shadow-sm` · `shadow-md` · `shadow-lg` · `shadow-xl`. All low-opacity navy-tinted shadows;
never aggressive.

## Motion — calm & premium

| Token | Value | Use |
| --- | --- | --- |
| `duration-fast` | 150ms | Hover, color transitions |
| `duration-base` | 220ms | Most UI transitions, modals |
| `duration-slow` | 320ms | Drawers, large reveals |

Easings: `ease-standard`, `ease-entrance`, `ease-exit`. Prebuilt animations: `animate-fade-in`,
`animate-slide-up-fade`, `animate-slide-in-right`, `animate-accordion-down`, etc.

---

## Using tokens in TypeScript

```ts
import { palette, spacing, radius, elevation, motion, fontSize } from '@/tokens';

palette.primary[900];        // '#10203B'
palette.accent.gold;         // '#B89B5E'
motion.duration.base;        // '220ms'
fontSize['h1'];              // ['2.5rem', { lineHeight, letterSpacing, fontWeight }]
```

To change the brand, edit `src/tokens/colors.ts` (hues) and `src/styles/tokens.css` (role
mapping). See [Theming](./theming.md).
