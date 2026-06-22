/**
 * RRA Color Tokens
 * -----------------
 * Approximation of the Russell Reynolds Associates brand palette: a dominant
 * deep navy, warm muted neutrals, restrained premium accents (gold / sand /
 * sage) and low-saturation semantic colors. No bright "startup SaaS" hues.
 *
 * The raw palette below is theme-independent (navy is always navy). Semantic
 * role tokens (surface, canvas, foreground, border, ring...) are defined as CSS
 * variables in `src/styles/tokens.css` so they can flip for dark mode.
 */

export const palette = {
  /** Deep institutional navy — the dominant brand color. */
  primary: {
    950: '#0B1526',
    900: '#10203B',
    800: '#17345A',
    700: '#204978',
    600: '#2B5F93',
    500: '#3B73A8',
    400: '#6092BE',
    300: '#94B5D3',
    200: '#C2D5E6',
    100: '#E3ECF4',
    50: '#F2F6FA',
  },
  /** Warm paper-like neutrals for editorial, high-whitespace layouts. */
  neutral: {
    900: '#121211',
    800: '#242421',
    700: '#3E3E39',
    600: '#56564F',
    500: '#73736B',
    400: '#A7A79D',
    300: '#D6D6CF',
    200: '#E8E8E2',
    100: '#F4F4F0',
    50: '#FAFAF8',
  },
  /** Premium accents — used sparingly for emphasis and prestige. */
  accent: {
    gold: '#B89B5E',
    goldSoft: '#D8C79A',
    sand: '#D8CBB1',
    sage: '#8D9B8A',
  },
  /** Low-saturation semantic status colors. */
  semantic: {
    success: '#2F6B4F',
    successSoft: '#E3EEE8',
    warning: '#A06B1A',
    warningSoft: '#F5ECDC',
    error: '#8A2D2D',
    errorSoft: '#F3E2E2',
    info: '#1D4E89',
    infoSoft: '#E1EAF3',
  },
} as const;

export type ColorScale = keyof typeof palette;
