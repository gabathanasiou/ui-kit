#!/usr/bin/env node
// Smart E2E selector — runs only the Playground specs your changes can touch.
//
//   npm run test:smart              # run affected specs
//   npm run test:smart -- --list    # just print the selection
//   SMART_BASE=origin/main npm run test:smart   # diff against a branch
//   npm run test:smart -- --full    # always run the entire suite
//
// Ported (right-sized) from lemon_schedule/scripts/smart-test.mjs (roadmap 447;
// compare app roadmap 393):
//  1. Collect changed files (git working tree vs $BASE, incl. untracked/staged).
//  2. Every changed file maps through RULES in scripts/smartTestSelection.ts
//     (source -> spec base names).
//     - 'ALL' (core shared surfaces) forces the full suite.
//     - A spec file change pulls in exactly that spec.
//     - An UNMAPPED src change runs canaries only, with a warning: add a rule
//       or run `npm run test:playground` before done.
//  3. Canaries (the core menu + morph specs) + last-run failures are always in.
//     Prior failures are resolved from Playwright's opaque test IDs (file-id
//     hash -> spec) BEFORE the no-change exit, retried with --last-failed.
//
// Runtime: this CLI imports the typed module scripts/smartTestSelection.ts, so
// the package script runs it through tsx (`tsx scripts/smart-test.mjs`). Direct
// `node scripts/smart-test.mjs` needs Node with native TS type stripping
// (>=22.18 / >=23.6). The pure selection logic is unit-tested by
// src/__tests__/smartTestSelection.test.ts. Never second-guess the ALL entries;
// when in doubt, run the full suite.

import { execSync, execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isRelevantFile, selectTests } from './smartTestSelection.ts';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = process.env.SMART_BASE || 'HEAD';
const CONFIG = 'playground/playwright.config.ts';

// ---- collect changed files (working tree vs BASE, incl. untracked) ----
function gitOut(args) {
  try { return execSync(`git ${args}`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString(); }
  catch { return ''; }
}
function changedFiles() {
  const files = new Set();
  for (const line of gitOut(`diff --name-only ${BASE}`).split('\n')) if (line.trim()) files.add(line.trim());
  for (const line of gitOut(`ls-files --others --exclude-standard`).split('\n')) if (line.trim()) files.add(line.trim());
  return [...files].filter(isRelevantFile).sort();
}

// Known spec files (playground/specs/, recursively) for Playwright test-ID ->
// file mapping. Paths stay repo-relative (the module hashes the testDir-relative
// part itself).
function knownSpecFiles() {
  const out = [];
  const walk = (rel) => {
    let entries;
    try { entries = readdirSync(join(ROOT, rel), { withFileTypes: true }); } catch { return; }
    for (const entry of entries) {
      const child = `${rel}/${entry.name}`;
      if (entry.isDirectory()) walk(child);
      else if (entry.name.endsWith('.spec.ts')) out.push(child);
    }
  };
  walk('playground/specs');
  return out.sort();
}

function readLastRun() {
  try {
    return JSON.parse(readFileSync(join(ROOT, 'test-results/.last-run.json'), 'utf8'));
  } catch {
    return null;
  }
}

function runCommand(command, args) {
  try {
    execFileSync(command, args, { cwd: ROOT, stdio: 'inherit' });
    return 0;
  } catch (e) {
    return typeof e.status === 'number' ? e.status : 1;
  }
}

function warnUnmatched(unmatched) {
  if (!unmatched.length) return;
  console.warn('\nUNMAPPED changes (cannot attribute to specs) — running canaries only:');
  for (const f of unmatched) console.warn('  ' + f);
  console.warn('Add a mapping rule in scripts/smartTestSelection.ts, or run `npm run test:playground` before done.\n');
}

function main() {
  const listOnly = process.argv.includes('--list');
  const forceFull = process.argv.includes('--full');
  const changed = changedFiles();
  const sel = selectTests({
    changed,
    lastRun: readLastRun(),
    specFiles: knownSpecFiles(),
    forceFull,
  });
  if (sel.prior.unresolved.length) {
    console.warn(`\nUNRESOLVED prior failure entries (cannot map to specs): ${sel.prior.unresolved.join(', ')}`);
  }
  for (const warning of sel.warnings) {
    console.warn(`\n[smart-test] WARNING: ${warning}`);
  }

  if (sel.mode === 'full') {
    console.log(forceFull ? '--full: running entire suite' : 'core/config change detected — running FULL suite.');
    if (listOnly) {
      console.log('(full suite)');
      return 0;
    }
    return runCommand('npx', ['playwright', 'test', '-c', CONFIG]);
  }

  if (sel.mode === 'nothing') {
    console.log(`no changes since ${BASE} — nothing to run. Use --full.`);
    return 0;
  }

  // No changed files: prior failures (mapped files listed).
  if (sel.changed.length === 0) {
    console.log(`no changes since ${BASE} — retrying ${sel.prior.rawCount} prior failure entr${sel.prior.rawCount === 1 ? 'y' : 'ies'} from last run:`);
    for (const f of sel.prior.files) console.log('  - ' + f);
    if (sel.mode === 'last-failed') console.log('re-running with Playwright --last-failed');
    if (listOnly) {
      if (sel.specs.length) console.log(sel.specs.join('\n'));
      return 0;
    }
    if (sel.mode === 'last-failed') {
      return runCommand('npx', ['playwright', 'test', '-c', CONFIG, '--last-failed']);
    }
    if (sel.mode === 'specs' && sel.specs.length) {
      console.log(`re-running ${sel.specs.length} prior failure spec(s):`);
      console.log(sel.specs.map(s => '  ' + s).join('\n'));
      return runCommand('npx', ['playwright', 'test', '-c', CONFIG, ...sel.specs]);
    }
    return 0;
  }

  warnUnmatched(sel.unmatched);
  console.log(`smart selection from ${BASE} (${sel.changed.length} changed):`);
  for (const f of sel.changed) console.log('  - ' + f);
  if (sel.prior.files.length) {
    console.log(`prior failures included: ${sel.prior.files.join(', ')}`);
  }

  if (listOnly) {
    console.log(sel.specs.join('\n'));
    return 0;
  }

  console.log(`running ${sel.specs.length} spec(s):`);
  console.log(sel.specs.map(s => '  ' + s).join('\n'));
  // Spec paths as Playwright positional filters (all projects: desktop + ipad,
  // plus iphone for iphone-touch).
  return runCommand('npx', ['playwright', 'test', '-c', CONFIG, ...sel.specs]);
}

process.exitCode = main();
