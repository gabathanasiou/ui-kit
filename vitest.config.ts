import { defineConfig } from 'vitest/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { glideForkAlias } from './scripts/glide-fork.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));

/* Pure-logic unit tests (the bottom of the pyramid — see docs/TESTING.md).
   Node environment, no DOM: co-located under `src/__tests__/*.test.ts`.
   DOM-bound modules opt into jsdom per file via `// @vitest-environment jsdom`.
   Run: `npm run test:unit` (watch: `npm run test:unit:watch`). */
export default defineConfig({
  // Same fork alias as vite.config.ts — nothing resolves the npm package.
  // The glide-overlay subpath resolves to SOURCE so kit self-reference tests
  // run without a prior package/dist build.
  resolve: {
    alias: [
      ...glideForkAlias,
      {
        find: /^@gabriel\/ui-kit\/glide-overlay$/,
        replacement: path.resolve(root, 'src/glide-overlay.ts'),
      },
    ],
  },
  test: {
    include: ['src/**/*.test.ts'],
    environment: 'node',
  },
});
