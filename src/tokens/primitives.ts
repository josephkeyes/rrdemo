/**
 * RRA Primitive Tokens — spacing (8pt grid), radius, elevation, motion, z-index.
 */

/** 8pt spacing grid. Tailwind already maps 1=4px ... so we extend the larger steps. */
export const spacing = {
  0: '0px',
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  5: '20px',
  6: '24px',
  8: '32px',
  10: '40px',
  12: '48px',
  16: '64px',
  20: '80px',
  24: '96px',
  32: '128px',
} as const;

/** Minimal rounding — institutional, restrained. */
export const radius = {
  none: '0px',
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  '2xl': '20px',
  pill: '999px',
} as const;

/** Subtle elevation only — never aggressive. */
export const elevation = {
  sm: '0 1px 2px rgba(11, 21, 38, 0.04)',
  md: '0 4px 12px rgba(11, 21, 38, 0.06)',
  lg: '0 8px 24px rgba(11, 21, 38, 0.08)',
  xl: '0 16px 40px rgba(11, 21, 38, 0.10)',
  'inner-sm': 'inset 0 1px 2px rgba(11, 21, 38, 0.05)',
} as const;

/** Calm, premium, understated motion. */
export const motion = {
  duration: {
    fast: '150ms',
    base: '220ms',
    slow: '320ms',
  },
  easing: {
    /** Standard easing for most UI transitions. */
    standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
    /** Decelerate — entering elements. */
    entrance: 'cubic-bezier(0.16, 1, 0.3, 1)',
    /** Accelerate — exiting elements. */
    exit: 'cubic-bezier(0.4, 0, 1, 1)',
  },
} as const;

export const zIndex = {
  base: 0,
  raised: 10,
  sticky: 100,
  dropdown: 1000,
  overlay: 1100,
  modal: 1200,
  popover: 1300,
  toast: 1400,
  tooltip: 1500,
} as const;
