#!/usr/bin/env node
/**
 * Build + package the RRA design system as a distributable npm tarball (.tgz).
 *
 * Steps:
 *   1. Build the library (ESM + CJS + .d.ts) into `dist/` via vite.lib.config.ts
 *   2. Copy the token stylesheet into `dist/`
 *   3. Assemble a clean publish folder (`.package/`) with a tailored package.json
 *   4. `npm pack` the publish folder, emitting the tarball into `release/`
 *
 * Usage: node scripts/build-lib.mjs   (or `npm run pack:lib`)
 */
import { execSync } from 'node:child_process';
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const pkgDir = path.join(root, '.package');
const releaseDir = path.join(root, 'release');

const PKG_NAME = '@rra/design-system';

/** Runtime dependencies the library actually imports (versions pulled from root). */
const RUNTIME_DEPS = [
  '@radix-ui/react-avatar',
  '@radix-ui/react-checkbox',
  '@radix-ui/react-dialog',
  '@radix-ui/react-dropdown-menu',
  '@radix-ui/react-label',
  '@radix-ui/react-popover',
  '@radix-ui/react-progress',
  '@radix-ui/react-radio-group',
  '@radix-ui/react-select',
  '@radix-ui/react-separator',
  '@radix-ui/react-slider',
  '@radix-ui/react-switch',
  '@radix-ui/react-tabs',
  '@radix-ui/react-toggle',
  '@radix-ui/react-tooltip',
  '@tanstack/react-table',
  'class-variance-authority',
  'clsx',
  'date-fns',
  'lucide-react',
  'react-day-picker',
  'recharts',
  'tailwind-merge',
];

function log(msg) {
  process.stdout.write(`\x1b[36m[pack:lib]\x1b[0m ${msg}\n`);
}

function run(cmd, cwd = root) {
  execSync(cmd, { cwd, stdio: 'inherit' });
}

// ---------------------------------------------------------------------------

const rootPkg = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));

log('Cleaning previous artifacts…');
for (const dir of [dist, pkgDir]) rmSync(dir, { recursive: true, force: true });
mkdirSync(releaseDir, { recursive: true });

log('Building library (ESM + CJS + types)…');
run('vite build --config vite.lib.config.ts');

log('Copying token stylesheet…');
cpSync(path.join(root, 'src/styles/tokens.css'), path.join(dist, 'tokens.css'));

log('Assembling publish package…');
mkdirSync(pkgDir, { recursive: true });
cpSync(dist, path.join(pkgDir, 'dist'), { recursive: true });

const dependencies = Object.fromEntries(
  RUNTIME_DEPS.map((name) => {
    const version = rootPkg.dependencies?.[name];
    if (!version) throw new Error(`Missing version for runtime dependency "${name}" in root package.json`);
    return [name, version];
  }),
);

const publishPkg = {
  name: PKG_NAME,
  version: rootPkg.version,
  description:
    'Russell Reynolds-inspired enterprise design system & component library for executive search tooling.',
  license: rootPkg.license ?? 'MIT',
  type: 'module',
  sideEffects: ['*.css'],
  main: './dist/index.cjs',
  module: './dist/index.mjs',
  types: './dist/index.d.ts',
  exports: {
    '.': {
      types: './dist/index.d.ts',
      import: './dist/index.mjs',
      require: './dist/index.cjs',
    },
    './tailwind-preset': {
      types: './dist/tailwind-preset.d.ts',
      import: './dist/tailwind-preset.mjs',
      require: './dist/tailwind-preset.cjs',
    },
    './tokens.css': './dist/tokens.css',
  },
  files: ['dist', 'README.md'],
  peerDependencies: {
    react: '>=18',
    'react-dom': '>=18',
    tailwindcss: '>=3.4',
  },
  peerDependenciesMeta: {
    tailwindcss: { optional: true },
  },
  dependencies,
  keywords: [
    'design-system',
    'component-library',
    'react',
    'tailwindcss',
    'enterprise',
    'executive-search',
    'radix-ui',
  ],
};

writeFileSync(path.join(pkgDir, 'package.json'), `${JSON.stringify(publishPkg, null, 2)}\n`);

// Ship a focused README inside the package.
const pkgReadme = existsSync(path.join(root, 'docs/PACKAGE.md'))
  ? readFileSync(path.join(root, 'docs/PACKAGE.md'), 'utf8')
  : readFileSync(path.join(root, 'README.md'), 'utf8');
writeFileSync(path.join(pkgDir, 'README.md'), pkgReadme);

log('Creating tarball…');
run(`npm pack --pack-destination "${releaseDir}"`, pkgDir);

const tarball = readdirSync(releaseDir)
  .filter((f) => f.endsWith('.tgz'))
  .map((f) => ({ f, t: statSync(path.join(releaseDir, f)).mtimeMs }))
  .sort((a, b) => b.t - a.t)[0]?.f;

log(`\x1b[32m✓ Tarball created:\x1b[0m release/${tarball ?? '(see release/ folder)'}`);
log('Install in a consumer project with:');
process.stdout.write(`\n  npm install ./release/${tarball ?? '<tarball>.tgz'}\n\n`);
