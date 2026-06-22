/**
 * RRA Advisory Design System — public library entry point.
 *
 * This barrel is the package's published surface. It intentionally excludes the
 * demo app (`App.tsx`, `main.tsx`), `templates/`, and `data/` mocks — those are
 * showcase-only and not part of the distributable library.
 */

// Components (foundations, forms, overlays, data-display, navigation, layouts,
// candidate, workflows, search)
export * from './components';

// Design tokens (palette, typography, spacing, radius, elevation, motion, z-index)
export * from './tokens';

// Hooks (useTheme, useLocalStorage, useDebouncedValue, useClickOutside, useMediaQuery)
export * from './hooks';

// Utilities
export { cn } from './lib/cn';
export * from './lib/format';

// Domain types
export * from './types';
