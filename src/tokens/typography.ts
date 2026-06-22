/**
 * RRA Typography Tokens
 * ---------------------
 * Editorial hierarchy with tight heading tracking and generous line-heights.
 * Inter (Neue Haas Grotesk fallback) for UI; Source Serif (Georgia fallback)
 * for executive/editorial highlights.
 */

export const fontFamily = {
  sans: ['Inter', 'Neue Haas Grotesk', 'ui-sans-serif', 'system-ui', 'sans-serif'],
  serif: ['Source Serif 4', 'Source Serif Pro', 'Georgia', 'ui-serif', 'serif'],
  mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
} as const;

/** [fontSize, { lineHeight, letterSpacing, fontWeight }] tuples for Tailwind. */
export const fontSize = {
  'display-xl': ['4.5rem', { lineHeight: '1.02', letterSpacing: '-0.03em', fontWeight: '600' }],
  'display-lg': ['3.75rem', { lineHeight: '1.04', letterSpacing: '-0.025em', fontWeight: '600' }],
  'display-md': ['3rem', { lineHeight: '1.08', letterSpacing: '-0.02em', fontWeight: '600' }],
  h1: ['2.5rem', { lineHeight: '1.12', letterSpacing: '-0.02em', fontWeight: '600' }],
  h2: ['2rem', { lineHeight: '1.18', letterSpacing: '-0.018em', fontWeight: '600' }],
  h3: ['1.5rem', { lineHeight: '1.25', letterSpacing: '-0.012em', fontWeight: '600' }],
  h4: ['1.25rem', { lineHeight: '1.35', letterSpacing: '-0.008em', fontWeight: '600' }],
  'body-lg': ['1.125rem', { lineHeight: '1.65', letterSpacing: '0em', fontWeight: '400' }],
  body: ['1rem', { lineHeight: '1.6', letterSpacing: '0em', fontWeight: '400' }],
  'body-sm': ['0.875rem', { lineHeight: '1.55', letterSpacing: '0em', fontWeight: '400' }],
  caption: ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.01em', fontWeight: '400' }],
  /** All-caps editorial eyebrow label used throughout the RRA brand. */
  eyebrow: ['0.75rem', { lineHeight: '1.2', letterSpacing: '0.14em', fontWeight: '600' }],
} as const;

export type FontSizeToken = keyof typeof fontSize;
