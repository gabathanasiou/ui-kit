import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createGlideOverlayBridge as sourceBridge } from '@gabriel/ui-kit/glide-overlay';
import { createGlideOverlayBridge as directBridge } from '../glide-overlay';

const ROOT = process.cwd();

const built = { dir: '', dist: '' };

beforeAll(() => {
  built.dir = mkdtempSync(join(ROOT, '.tmp-glide-overlay-build-'));
  built.dist = join(built.dir, 'dist');

  execFileSync(process.execPath, [
    join(ROOT, 'node_modules/vite/bin/vite.js'),
    'build',
    '--outDir', built.dist,
    '--logLevel', 'silent',
  ], { cwd: ROOT, stdio: 'pipe' });

  execFileSync(process.execPath, [
    join(ROOT, 'node_modules/typescript/bin/tsc'),
    '-p', 'tsconfig.build.json',
    '--outDir', built.dist,
  ], { cwd: ROOT, stdio: 'pipe' });

  copyFileSync(join(ROOT, 'package.json'), join(built.dir, 'package.json'));
}, 90_000);

afterAll(() => {
  if (built.dir) rmSync(built.dir, { recursive: true, force: true });
});

describe('@gabriel/ui-kit/glide-overlay entry', () => {
  it('resolves the package subpath to source without a prior dist build', () => {
    expect(sourceBridge).toBe(directBridge);
  });

  it('publishes the dedicated subpath with types, ESM and CJS outputs', () => {
    const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
    expect(pkg.exports['./glide-overlay']).toEqual({
      types: './dist/glide-overlay.d.ts',
      import: './dist/glide-overlay.js',
      require: './dist/glide-overlay.cjs',
    });

    for (const file of ['glide-overlay.js', 'glide-overlay.cjs', 'glide-overlay.d.ts', 'glide/overlayBridge.d.ts']) {
      expect(existsSync(join(built.dist, file)), file).toBe(true);
    }
    const declarations = readFileSync(join(built.dist, 'glide-overlay.d.ts'), 'utf8');
    expect(declarations).toContain('createGlideOverlayBridge');
  });

  it('imports as ESM and CJS and exposes a working bridge', async () => {
    const esm = await import(pathToFileURL(join(built.dist, 'glide-overlay.js')).href);
    const cjs = createRequire(import.meta.url)(join(built.dist, 'glide-overlay.cjs'));
    expect(typeof esm.createGlideOverlayBridge).toBe('function');
    expect(typeof cjs.createGlideOverlayBridge).toBe('function');
    for (const bridge of [
      esm.createGlideOverlayBridge({ ownerDocument: null } as unknown as HTMLElement),
      cjs.createGlideOverlayBridge({ ownerDocument: null } as unknown as HTMLElement),
    ]) {
      expect(bridge.gap).toBe(12);
      expect(bridge.coordinate(() => null)).toBeNull();
      const stop = bridge.observe(() => {});
      expect(typeof stop).toBe('function');
      stop();
    }
  });

  it.each(['js', 'cjs'])('is a pure leaf with no Glide/root runtime dependency or import cycle (%s)', (ext) => {
    const entry = join(built.dist, `glide-overlay.${ext}`);
    const graph = importsOf(entry);
    expect(graph.external).toEqual(new Set());
    expect(graph.local.has(resolve(built.dist, `index.${ext}`))).toBe(false);
    for (const file of graph.files) {
      const code = readFileSync(file, 'utf8');
      expect(code, relative(built.dist, file)).not.toContain('@glideapps/glide-data-grid');
    }
    expect(hasImportCycle(entry)).toBe(false);
  });

  it('self-references the prebuilt package subpath from a fresh package without dist history', () => {
    writeFileSync(
      join(built.dir, 'check.mjs'),
      "import { createGlideOverlayBridge } from '@gabriel/ui-kit/glide-overlay';\n" +
      "if (typeof createGlideOverlayBridge !== 'function') throw new Error('missing ESM export');\n",
    );
    writeFileSync(
      join(built.dir, 'check.cjs'),
      "const { createGlideOverlayBridge } = require('@gabriel/ui-kit/glide-overlay');\n" +
      "if (typeof createGlideOverlayBridge !== 'function') throw new Error('missing CJS export');\n",
    );
    execFileSync(process.execPath, ['check.mjs'], { cwd: built.dir, stdio: 'pipe' });
    execFileSync(process.execPath, ['check.cjs'], { cwd: built.dir, stdio: 'pipe' });
  });
});

function importsOf(entry: string): { files: Set<string>; local: Set<string>; external: Set<string> } {
  const files = new Set<string>();
  const local = new Set<string>();
  const external = new Set<string>();
  const queue = [resolve(entry)];
  while (queue.length > 0) {
    const file = queue.pop()!;
    if (files.has(file)) continue;
    files.add(file);
    const code = readFileSync(file, 'utf8');
    const specifier = /(?:from\s+|require\s*\(\s*|import\s*\(\s*)["']([^"']+)["']/g;
    for (const match of code.matchAll(specifier)) {
      const spec = match[1];
      if (spec.startsWith('.')) {
        const next = resolve(dirname(file), spec);
        local.add(next);
        queue.push(next);
      } else {
        external.add(spec);
      }
    }
  }
  return { files, local, external };
}

function hasImportCycle(entry: string): boolean {
  const visiting = new Set<string>();
  const done = new Set<string>();
  const visit = (file: string): boolean => {
    if (visiting.has(file)) return true;
    if (done.has(file)) return false;
    visiting.add(file);
    const code = readFileSync(file, 'utf8');
    const specifier = /(?:from\s+|require\s*\(\s*|import\s*\(\s*)["']([^"']+)["']/g;
    for (const match of code.matchAll(specifier)) {
      const spec = match[1];
      if (!spec.startsWith('.')) continue;
      if (visit(resolve(dirname(file), spec))) return true;
    }
    visiting.delete(file);
    done.add(file);
    return false;
  };
  return visit(resolve(entry));
}
