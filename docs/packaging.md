# Packaging & Distribution

The component library is published as an npm-style tarball (`.tgz`) so it can be installed into
any consumer project (including Bolt.new prototypes) without a registry.

## Build the tarball

```bash
npm run pack:lib
```

This runs `scripts/build-lib.mjs`, which:

1. **Builds the library** with `vite.lib.config.ts` → `dist/`
   - `index.mjs` (ESM) + `index.cjs` (CommonJS), with source maps
   - bundled type declarations (`index.d.ts` + a mirrored `.d.ts` tree)
   - `tailwind-preset.{mjs,cjs,d.ts}`
   - all third-party packages **externalized** (React stays a single peer instance)
2. **Copies** `src/styles/tokens.css` → `dist/tokens.css`
3. **Assembles** a clean publish folder (`.package/`) with a tailored `package.json`
   (correct `name`, `exports`, `peerDependencies`, and only the runtime `dependencies`
   the components actually use)
4. **Packs** it with `npm pack`, emitting the tarball into `release/`

Output:

```
release/rra-design-system-1.0.0.tgz
```

> `npm run build:lib` performs only step 1 (useful for local verification or wiring into other
> bundlers).

## What's in the package

```
@rra/design-system
├─ dist/
│  ├─ index.mjs / index.cjs        # bundled components, tokens, hooks, utils
│  ├─ index.d.ts (+ .d.ts tree)    # full TypeScript types
│  ├─ tailwind-preset.{mjs,cjs,d.ts}
│  └─ tokens.css                   # CSS variables + .dark theme
└─ package.json                    # exports map, peers, runtime deps
```

Package manifest highlights:

```jsonc
{
  "name": "@rra/design-system",
  "type": "module",
  "sideEffects": ["*.css"],
  "exports": {
    ".":                 { "types": "./dist/index.d.ts", "import": "./dist/index.mjs", "require": "./dist/index.cjs" },
    "./tailwind-preset": { "types": "./dist/tailwind-preset.d.ts", "import": "./dist/tailwind-preset.mjs", "require": "./dist/tailwind-preset.cjs" },
    "./tokens.css":      "./dist/tokens.css"
  },
  "peerDependencies": { "react": ">=18", "react-dom": ">=18", "tailwindcss": ">=3.4" }
}
```

React/React-DOM are **peers** (the consumer owns the React instance); Tailwind is an optional
peer (only needed to consume the preset). Radix, Recharts, TanStack Table, lucide, date-fns and
react-day-picker are declared as runtime `dependencies`.

## Consuming the library

### 1. Install

```bash
npm install ./release/rra-design-system-1.0.0.tgz
# or, after publishing to a registry:
# npm install @rra/design-system
```

### 2. Wire up Tailwind

```ts
// tailwind.config.ts
import rraPreset from '@rra/design-system/tailwind-preset';

export default {
  presets: [rraPreset],
  content: [
    './src/**/*.{ts,tsx}',
    './node_modules/@rra/design-system/dist/**/*.{js,mjs,cjs}', // generate the components' classes
  ],
};
```

### 3. Import the tokens stylesheet once

```ts
// app entry (e.g. main.tsx)
import '@rra/design-system/tokens.css';
```

### 4. Use components

```tsx
import { Button, Card, DataTable } from '@rra/design-system';
import * as Tooltip from '@radix-ui/react-tooltip';

export default function App() {
  return (
    <Tooltip.Provider delayDuration={200}>
      <Card>
        <Button variant="primary">Advance candidate</Button>
      </Card>
    </Tooltip.Provider>
  );
}
```

## Versioning

The tarball version tracks the `version` field in the repo's root `package.json`. Bump it
(`npm version patch|minor|major`) before running `npm run pack:lib` to cut a new release.

## Notes

- The demo app (`templates/`, `App.tsx`, `data/` mocks) is **excluded** from the library bundle.
- `dist/`, `dist-app/`, `.package/`, and `release/` are git-ignored build artifacts.
