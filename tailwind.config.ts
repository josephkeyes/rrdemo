import type { Config } from 'tailwindcss';
import preset from './tailwind.preset';

/**
 * App Tailwind config. The full RRA token theme lives in `tailwind.preset.ts`
 * (also shipped with the library) so the design system stays the single source
 * of truth for both this demo app and downstream consumers.
 */
const config: Config = {
  presets: [preset as Config],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
};

export default config;
