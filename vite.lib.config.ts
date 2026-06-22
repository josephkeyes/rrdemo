import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import path from 'node:path';

/**
 * Library build config. Produces a tree-shakeable, framework-agnostic component
 * library in `dist/` (ESM + CJS + bundled type declarations). All third-party
 * packages are externalized so the consumer dedupes a single React instance and
 * controls peer versions.
 *
 * Run via `npm run build:lib` (or the full `npm run pack:lib` packaging flow).
 */
export default defineConfig({
  plugins: [
    react(),
    dts({
      entryRoot: 'src',
      include: ['src', 'tailwind.preset.ts'],
      exclude: [
        'src/main.tsx',
        'src/App.tsx',
        'src/templates/**',
        'src/data/**',
        '**/*.test.*',
      ],
      insertTypesEntry: true,
      tsconfigPath: './tsconfig.json',
    }),
  ],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: true,
    lib: {
      entry: {
        index: path.resolve(__dirname, 'src/index.ts'),
        'tailwind-preset': path.resolve(__dirname, 'tailwind.preset.ts'),
      },
      formats: ['es', 'cjs'],
      fileName: (format, name) => `${name}.${format === 'es' ? 'mjs' : 'cjs'}`,
    },
    rollupOptions: {
      // Externalize everything that isn't local source (relative or @/ alias).
      external: (id) =>
        !id.startsWith('.') &&
        !id.startsWith('@/') &&
        !path.isAbsolute(id),
    },
  },
});
