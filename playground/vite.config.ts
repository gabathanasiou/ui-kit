import { defineConfig } from 'vite';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { glideForkAlias } from '../scripts/glide-fork.mjs';

/* Playground dev server — imports the kit SOURCE (../src/index.ts) directly,
   so kit changes are live without building. Run from the kit root:
   `npx vite playground` (or `npm run playground`). Tailwind v4 + the kit
   tokens.css reproduce the app's rendering exactly (the kit ships Tailwind
   classes the consumer provides). */
export default defineConfig({
  root: __dirname,
  plugins: [react(), tailwindcss()],
  // The playground imports the kit source, which imports our Glide fork.
  // Published subpaths used by the playground also resolve to SOURCE so dev
  // and Playwright never need a prior package/dist build.
  resolve: {
    alias: [
      ...glideForkAlias,
      {
        find: /^@gabriel\/ui-kit\/glide-overlay$/,
        replacement: path.resolve(__dirname, '../src/glide-overlay.ts'),
      },
    ],
  },
  server: {
    port: 5183,
    strictPort: true,
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'lucide-react', '@radix-ui/react-dropdown-menu', '@radix-ui/react-dialog', '@floating-ui/react-dom'],
  },
});
