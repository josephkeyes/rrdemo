# Theming & Dark Mode

## How theming works

The library separates **raw palette** values from **semantic role tokens**:

```
src/tokens/colors.ts      →  raw hues (navy, neutral, accent, semantic)
src/styles/tokens.css     →  --color-* role variables, mapped per theme
tailwind.preset.ts        →  exposes both as Tailwind utilities
```

Components only reference **role tokens** (`bg-surface`, `text-fg`, `border-border`,
`bg-brand`, `ring-ring`, …). Because those are CSS variables, switching the active variable
set re-themes the entire UI with **zero component changes**.

## Dark mode

Dark mode is class-based. Toggle the `dark` class on `<html>`:

```tsx
import { useTheme } from '@/hooks';

function ThemeToggle() {
  const { theme, toggle } = useTheme(); // persists to localStorage, syncs the `dark` class
  return <button onClick={toggle}>{theme === 'dark' ? 'Light' : 'Dark'}</button>;
}
```

`useTheme()`:
- reads/writes `rra-theme` in `localStorage`
- adds/removes `.dark` on `document.documentElement`
- returns `{ theme, setTheme, toggle }`

The `TopNav` component already wires this up via its `theme` / `onToggleTheme` props.

## The dark token set

`src/styles/tokens.css` defines a `.dark` block that remaps every role:

```css
:root {
  --color-canvas: #fafaf8;
  --color-surface: #ffffff;
  --color-fg: #242421;
  --color-brand: #10203b;
  /* … */
}

.dark {
  --color-canvas: #0b1526;
  --color-surface: #10203b;
  --color-fg: #f4f4f0;
  --color-brand: #6092be;
  /* … */
}
```

## Re-skinning for a sub-brand

You have three levers, in increasing scope:

1. **Recolor roles only** — edit the `--color-*` variables in `tokens.css`. Fastest; no rebuild
   of token TS needed.
2. **Change the palette** — edit `src/tokens/colors.ts`, then re-map roles in `tokens.css`.
   Also updates the raw palette utilities (`primary-*`, etc.).
3. **Scoped theme** — define overrides under a wrapper class and toggle it on a subtree:

```css
.theme-client-portal {
  --color-brand: #1d4e89;
  --color-accent: #b89b5e;
}
```

```tsx
<div className="theme-client-portal">
  {/* everything inside renders with the client-portal brand */}
</div>
```

## The Tailwind preset (for consumers)

When you consume the published package, add the shared preset so your Tailwind build knows about
the RRA tokens, and import the token stylesheet once:

```ts
// tailwind.config.ts (consumer app)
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
// app entry (consumer app)
import '@rra/design-system/tokens.css';
```

> Including the package's `dist` in `content` ensures Tailwind generates the utility classes the
> components rely on. The `tokens.css` import provides the `--color-*` variables (and the `.dark`
> theme) at runtime.

See [Packaging & Distribution](./packaging.md) for the full consumer setup.
