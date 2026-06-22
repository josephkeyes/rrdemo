import type { Config } from 'tailwindcss';
import { palette } from './src/tokens/colors';
import { fontFamily, fontSize } from './src/tokens/typography';
import { spacing, radius, elevation, motion } from './src/tokens/primitives';

/**
 * RRA Advisory Tailwind preset.
 *
 * Consumers of the component library should add this preset to their own
 * `tailwind.config`, e.g.:
 *
 *   import rraPreset from '@rra/design-system/tailwind-preset';
 *   export default {
 *     presets: [rraPreset],
 *     content: ['./src/**\/*.{ts,tsx}', './node_modules/@rra/design-system/dist/**\/*.js'],
 *   };
 *
 * and import the token stylesheet once: `import '@rra/design-system/tokens.css'`.
 */
const preset: Omit<Config, 'content'> = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: palette.primary,
        neutral: palette.neutral,
        gold: palette.accent.gold,
        sand: palette.accent.sand,
        sage: palette.accent.sage,
        'gold-soft': palette.accent.goldSoft,
        success: palette.semantic.success,
        warning: palette.semantic.warning,
        error: palette.semantic.error,
        info: palette.semantic.info,
        'success-soft': palette.semantic.successSoft,
        'warning-soft': palette.semantic.warningSoft,
        'error-soft': palette.semantic.errorSoft,
        'info-soft': palette.semantic.infoSoft,

        canvas: 'var(--color-canvas)',
        surface: {
          DEFAULT: 'var(--color-surface)',
          raised: 'var(--color-surface-raised)',
          sunken: 'var(--color-surface-sunken)',
          inverse: 'var(--color-surface-inverse)',
        },
        fg: {
          DEFAULT: 'var(--color-fg)',
          muted: 'var(--color-fg-muted)',
          subtle: 'var(--color-fg-subtle)',
          'on-inverse': 'var(--color-fg-onInverse)',
          'on-inverse-muted': 'var(--color-fg-onInverse-muted)',
        },
        border: {
          DEFAULT: 'var(--color-border)',
          strong: 'var(--color-border-strong)',
          inverse: 'var(--color-border-inverse)',
        },
        brand: {
          DEFAULT: 'var(--color-primary)',
          hover: 'var(--color-primary-hover)',
          active: 'var(--color-primary-active)',
          fg: 'var(--color-primary-fg)',
        },
        accent: {
          DEFAULT: 'var(--color-accent)',
          soft: 'var(--color-accent-soft)',
        },
        ring: 'var(--color-ring)',
      },
      fontFamily: {
        sans: [...fontFamily.sans],
        serif: [...fontFamily.serif],
        mono: [...fontFamily.mono],
      },
      fontSize: fontSize as unknown as Record<string, [string, Record<string, string>]>,
      spacing,
      borderRadius: radius,
      boxShadow: elevation,
      transitionTimingFunction: {
        standard: motion.easing.standard,
        entrance: motion.easing.entrance,
        exit: motion.easing.exit,
      },
      transitionDuration: {
        fast: motion.duration.fast.replace('ms', ''),
        base: motion.duration.base.replace('ms', ''),
        slow: motion.duration.slow.replace('ms', ''),
      },
      maxWidth: {
        prose: '68ch',
        content: '1440px',
        reading: '760px',
      },
      keyframes: {
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'slide-up-fade': {
          from: { opacity: '0', transform: 'translateY(6px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-down-fade': {
          from: { opacity: '0', transform: 'translateY(-6px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-right': {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
        'slide-in-left': {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(0)' },
        },
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        shimmer: { '100%': { transform: 'translateX(100%)' } },
      },
      animation: {
        'fade-in': 'fade-in 220ms cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-up-fade': 'slide-up-fade 220ms cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-down-fade': 'slide-down-fade 220ms cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-in-right': 'slide-in-right 320ms cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-in-left': 'slide-in-left 320ms cubic-bezier(0.16, 1, 0.3, 1)',
        'accordion-down': 'accordion-down 220ms cubic-bezier(0.16, 1, 0.3, 1)',
        'accordion-up': 'accordion-up 220ms cubic-bezier(0.4, 0, 1, 1)',
      },
    },
  },
  plugins: [],
};

export default preset;
