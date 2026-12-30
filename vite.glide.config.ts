import { defineConfig } from 'vite';
import { glideForkAlias } from './scripts/glide-fork.mjs';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // The kit runs OUR fork (see vendor/glide-data-grid/README.md).
  resolve: { alias: glideForkAlias },
  build: {
    emptyOutDir: false,
    lib: {
      entry: 'src/glide-sheet.ts',
      formats: ['es', 'cjs'],
      fileName: (format) => (format === 'es' ? 'glide-sheet.js' : 'glide-sheet.cjs'),
    },
    rollupOptions: {
      output: {
        banner: '"use client";',
      },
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
    },
  },
});
