import { defineConfig } from 'vite';
import { glideForkAlias } from './scripts/glide-fork.mjs';
import react from '@vitejs/plugin-react';

/* One multi-entry build for every published JS entry. Rollup extracts the
   shared runtime (ThemeScope/KitThemeContext, popout document/portal contexts,
   device state, menus/modals) into common chunks imported by BOTH the root and
   `glide-sheet`, so a host's root providers are the ones the sheet consumes —
   never a second bundled copy. `@glideapps/glide-data-grid` stays EXTERNAL
   (the host's vendored fork is the one runtime) and the root entry's import
   graph never reaches it. */
export default defineConfig({
  plugins: [react()],
  // The kit runs OUR fork (see vendor/glide-data-grid/README.md).
  resolve: { alias: glideForkAlias },
  build: {
    lib: {
      entry: {
        index: 'src/index.ts',
        'glide-sheet': 'src/glide-sheet.ts',
        'glide-controls': 'src/glide/controls.ts',
        'glide-overlay': 'src/glide-overlay.ts',
      },
    },
    rollupOptions: {
      external: [
        'react',
        'react-dom',
        'react-dom/client',
        'react-dom/server',
        'react/jsx-runtime',
        // The grid runtime is the HOST's: the kit wraps Glide but never ships
        // a second copy of it (the app aliases its vendored fork).
        '@glideapps/glide-data-grid',
        '@radix-ui/react-dialog',
        '@radix-ui/react-dropdown-menu',
        'lucide-react',
        '@floating-ui/react-dom',
        '@tiptap/react',
        '@tiptap/pm',
        '@tiptap/pm/state',
        '@tiptap/pm/view',
        '@tiptap/suggestion',
        '@tiptap/starter-kit',
        '@tiptap/extension-color',
        '@tiptap/extension-link',
        '@tiptap/extension-mention',
        '@tiptap/extension-placeholder',
        '@tiptap/extension-text-style',
        '@tiptap/extension-underline',
      ],
      output: [
        {
          format: 'es',
          entryFileNames: '[name].js',
          chunkFileNames: 'chunks/[name]-[hash].js',
          banner: '"use client";',
        },
        {
          format: 'cjs',
          entryFileNames: '[name].cjs',
          chunkFileNames: 'chunks/[name]-[hash].cjs',
          banner: '"use client";',
          exports: 'named',
        },
      ],
    },
  },
});
