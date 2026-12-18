#!/usr/bin/env node
// One reproducible patch + distribution path for the vendored Glide fork
// (ui-kit vendor/glide-data-grid is the authoritative baseline).
//
//   node scripts/glide-fork-drift.mjs --check
//       Verify the vendored tree against vendor/glide-data-grid/FORK-MANIFEST.json:
//       exact file set + sha256, no source maps, every patch's `fork:` markers
//       present. Dependency-free and local (CI-safe; never reads sibling repos).
//       Wired into `npm run lint` as `lint:glide`.
//
//   node scripts/glide-fork-drift.mjs --verify <lemon-repo | vendor-dir>
//       Compare a Lemon checkout's vendor/glide-data-grid with the kit's
//       (verified) canonical tree. Read-only; exits non-zero on drift. A target
//       manifest may declare target-local patches (patch ids not in the kit):
//       those files are allowed to differ after canonical markers are checked,
//       and the target manifest/README may document them.
//
//   node scripts/glide-fork-drift.mjs --sync <lemon-repo>
//       Copy the canonical tree into a Lemon checkout's vendor/glide-data-grid
//       (all-or-nothing swap; refuses foreign targets, anything under
//       node_modules, and targets carrying target-local patches). Runs --check
//       first so a drifted kit is never distributed.
//
//   node scripts/glide-fork-drift.mjs --update-hashes
//       After an INTENTIONAL vendored edit / README change, regenerate the
//       manifest's file hash map (the patch metadata stays hand-maintained).
//       Review `git diff vendor/glide-data-grid/FORK-MANIFEST.json` before commit.
//
// See vendor/glide-data-grid/README.md for the patch inventory and workflow.
import { createHash } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  realpathSync,
  renameSync,
  rmSync,
  statSync,
  chmodSync,
  copyFileSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const VENDOR_DIR = join(ROOT, 'vendor/glide-data-grid');
const MANIFEST_NAME = 'FORK-MANIFEST.json';
const MANIFEST_PATH = join(VENDOR_DIR, MANIFEST_NAME);

function die(message) {
  console.error(`glide-fork: ${message}`);
  process.exit(1);
}

function toPosix(rel) {
  return rel.split(sep).join('/');
}

function walkFiles(dir, base = dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isSymbolicLink()) die(`refusing symlink inside vendored tree: ${full}`);
    if (entry.isDirectory()) out.push(...walkFiles(full, base));
    else if (entry.isFile()) out.push(toPosix(relative(base, full)));
    else die(`unexpected entry inside vendored tree: ${full}`);
  }
  return out.sort();
}

function sha256File(file) {
  return createHash('sha256').update(readFileSync(file)).digest('hex');
}

function readManifest() {
  if (!existsSync(MANIFEST_PATH)) die(`missing manifest: ${MANIFEST_PATH}`);
  let manifest;
  try {
    manifest = JSON.parse(readFileSync(MANIFEST_PATH, 'utf8'));
  } catch (error) {
    die(`invalid manifest JSON: ${String(error)}`);
  }
  if (manifest.schema !== 1) die(`unsupported manifest schema: ${String(manifest.schema)}`);
  if (!manifest.files || typeof manifest.files !== 'object') die('manifest has no files map');
  return manifest;
}

/** Patch entries carry human docs + machine guards (`markers`). */
function validatePatchMetadata(manifest, vendorDir = VENDOR_DIR) {
  const errors = [];
  if (!Array.isArray(manifest.patches)) return ['manifest has no patches array'];
  const ids = new Set();
  for (const patch of manifest.patches) {
    if (typeof patch.id !== 'number' || ids.has(patch.id)) errors.push(`bad/duplicate patch id: ${JSON.stringify(patch.id)}`);
    else ids.add(patch.id);
    if (!patch.title) errors.push(`patch ${patch.id}: missing title`);
    if (!Array.isArray(patch.files) || (patch.files.length === 0 && patch.rule !== 'no-source-maps')) {
      errors.push(`patch ${patch.id}: missing files[]`);
    }
    for (const marker of patch.markers ?? []) {
      if (!marker.file || !Array.isArray(marker.contains) || marker.contains.length === 0) {
        errors.push(`patch ${patch.id}: malformed marker entry ${JSON.stringify(marker)}`);
        continue;
      }
      const full = join(vendorDir, marker.file);
      if (!existsSync(full)) {
        errors.push(`patch ${patch.id}: marker file missing: ${marker.file}`);
        continue;
      }
      const text = readFileSync(full, 'utf8');
      for (const needle of marker.contains) {
        if (!text.includes(needle)) errors.push(`patch ${patch.id}: fork marker missing in ${marker.file}: ${JSON.stringify(needle)}`);
      }
    }
  }
  return errors;
}

/** Verify the kit's vendored tree against the manifest. Returns { errors, manifest }. */
function checkKit() {
  const manifest = readManifest();
  const errors = validatePatchMetadata(manifest);
  const actual = walkFiles(VENDOR_DIR).filter(file => file !== MANIFEST_NAME);
  const actualSet = new Set(actual);
  const expected = manifest.files;
  const expectedSet = new Set(Object.keys(expected));

  if (manifest.fileCount !== expectedSet.size) {
    errors.push(`manifest fileCount ${manifest.fileCount} does not match files map (${expectedSet.size})`);
  }
  const missing = [...expectedSet].filter(file => !actualSet.has(file)).sort();
  const unexpected = [...actualSet].filter(file => !expectedSet.has(file)).sort();
  if (missing.length) errors.push(`missing file(s):\n    ${missing.join('\n    ')}`);
  if (unexpected.length) errors.push(`unexpected file(s) not in manifest:\n    ${unexpected.join('\n    ')}`);

  const changed = [];
  for (const file of [...expectedSet].filter(file => actualSet.has(file)).sort()) {
    if (sha256File(join(VENDOR_DIR, file)) !== expected[file]) changed.push(file);
  }
  if (changed.length) {
    errors.push(
      `file content differs from manifest (intentional vendored edit? update the patch list + run --update-hashes):\n    ${changed.join('\n    ')}`,
    );
  }

  // Patch 6 guard: no source maps (neither files nor dangling comments).
  const maps = actual.filter(file => file.endsWith('.map'));
  if (maps.length) errors.push(`source map file(s) present:\n    ${maps.join('\n    ')}`);
  const mapRefs = [];
  for (const file of actual) {
    const text = readFileSync(join(VENDOR_DIR, file), 'latin1');
    if (text.includes('sourceMappingURL=')) mapRefs.push(file);
  }
  if (mapRefs.length) errors.push(`sourceMappingURL comment(s) present:\n    ${mapRefs.join('\n    ')}`);

  // The vendored package metadata must match the manifest pin.
  try {
    const pkg = JSON.parse(readFileSync(join(VENDOR_DIR, 'upstream-package.json'), 'utf8'));
    if (pkg.version !== manifest.upstreamVersion) {
      errors.push(`upstream-package.json version ${pkg.version} != manifest upstreamVersion ${manifest.upstreamVersion}`);
    }
  } catch (error) {
    errors.push(`cannot read upstream-package.json: ${String(error)}`);
  }

  return { errors, manifest, fileCount: actual.length };
}

function cmdCheck() {
  const { errors, manifest, fileCount } = checkKit();
  if (errors.length) {
    console.error('Glide fork drift check FAILED:\n');
    for (const error of errors) console.error(`  - ${error}`);
    console.error('\nFix: restore the file from git, or (for an intentional vendored change) update the patch list in vendor/glide-data-grid/README.md + FORK-MANIFEST.json and run `node scripts/glide-fork-drift.mjs --update-hashes`.');
    process.exit(1);
  }
  console.log(`Glide fork drift check OK — ${fileCount} files, ${manifest.patches.length} patches, ${manifest.upstreamVersion}.`);
}

/**
 * Resolve and validate a Lemon target path (repo root or its vendor/glide-data-grid).
 * Refuses anything that is not a lemon-schedule checkout aliasing the vendored
 * runtime, anything that resolves to the canonical kit tree, and everything
 * under node_modules / an installed npm package.
 */
function resolveLemonTarget(arg) {
  if (!arg) die('missing target path (usage: --verify <lemon-repo> | --sync <lemon-repo>)');
  const abs = resolve(arg);
  if (!existsSync(abs)) die(`target does not exist: ${abs}`);
  const real = realpathSync(abs);
  if (real.split(sep).includes('node_modules')) {
    die(`refusing target inside node_modules: ${real} (never edit node_modules; sync the Lemon vendor tree instead)`);
  }
  let root;
  let vendorDir;
  const base = real.split(sep).pop();
  const parent = dirname(real).split(sep).pop();
  if (base === 'glide-data-grid' && parent === 'vendor') {
    vendorDir = real;
    root = resolve(real, '..', '..');
  } else {
    root = real;
    vendorDir = join(root, 'vendor', 'glide-data-grid');
  }
  if (resolve(vendorDir) === resolve(VENDOR_DIR)) {
    die(`refusing to treat the canonical kit vendor tree as a Lemon target: ${vendorDir}`);
  }
  const pkgPath = join(root, 'package.json');
  if (!existsSync(pkgPath)) die(`refusing foreign target (no package.json): ${root}`);
  let pkg;
  try {
    pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
  } catch (error) {
    die(`refusing foreign target (unreadable package.json): ${String(error)}`);
  }
  if (pkg.name !== 'lemon-schedule') {
    die(`refusing foreign target: package.json name is ${JSON.stringify(pkg.name)}, expected "lemon-schedule"`);
  }
  const vitePath = join(root, 'vite.config.ts');
  if (!existsSync(vitePath) || !readFileSync(vitePath, 'utf8').includes('vendor/glide-data-grid')) {
    die(`refusing foreign target: ${vitePath} does not alias vendor/glide-data-grid`);
  }
  return { root, vendorDir };
}

function compareTrees(targetVendorDir) {
  if (!existsSync(targetVendorDir)) return null;
  const kitFiles = new Set(walkFiles(VENDOR_DIR));
  const targetFiles = new Set(walkFiles(targetVendorDir));
  const missing = [...kitFiles].filter(file => !targetFiles.has(file)).sort();
  const extra = [...targetFiles].filter(file => !kitFiles.has(file)).sort();
  const changed = [];
  for (const file of [...kitFiles].filter(file => targetFiles.has(file)).sort()) {
    if (sha256File(join(VENDOR_DIR, file)) !== sha256File(join(targetVendorDir, file))) changed.push(file);
  }
  return { missing, extra, changed, targetCount: targetFiles.size };
}

function patchLabel(patch) {
  return `${patch.id}${patch.title ? ` (${patch.title})` : ''}`;
}

function readTargetManifest(vendorDir) {
  const path = join(vendorDir, MANIFEST_NAME);
  if (!existsSync(path)) return { manifest: null, error: null };
  try {
    return { manifest: JSON.parse(readFileSync(path, 'utf8')), error: null };
  } catch (error) {
    return { manifest: null, error: `invalid target ${MANIFEST_NAME}: ${String(error)}` };
  }
}

/** Inspect a Lemon target: enforce shared patch metadata + target manifest
 *  hashes, and return any target-local patches (ids the kit does not own). */
function inspectTargetManifest(targetVendorDir, targetManifest, kitManifest) {
  const errors = [];
  const localPatches = [];
  if (targetManifest.schema !== 1) errors.push(`target unsupported manifest schema: ${JSON.stringify(targetManifest.schema)}`);
  if (targetManifest.package !== kitManifest.package) errors.push(`target package ${JSON.stringify(targetManifest.package)} != kit ${JSON.stringify(kitManifest.package)}`);
  if (targetManifest.upstreamVersion !== kitManifest.upstreamVersion) errors.push(`target upstreamVersion ${JSON.stringify(targetManifest.upstreamVersion)} != kit ${JSON.stringify(kitManifest.upstreamVersion)}`);
  if (!Array.isArray(targetManifest.patches)) {
    errors.push('target manifest has no patches array');
    return { errors, localPatches, localFiles: new Set() };
  }
  const kitById = new Map(kitManifest.patches.map(patch => [patch.id, patch]));
  const targetIds = new Set();
  for (const patch of targetManifest.patches) {
    if (typeof patch.id !== 'number' || targetIds.has(patch.id)) {
      errors.push(`target bad/duplicate patch id: ${JSON.stringify(patch.id)}`);
      continue;
    }
    targetIds.add(patch.id);
    if (kitById.has(patch.id)) {
      const canonical = kitById.get(patch.id);
      if (JSON.stringify(patch) !== JSON.stringify(canonical)) {
        errors.push(`target canonical patch ${patch.id} metadata differs from kit (keep shared patch entries identical; declare target-only changes as a new local patch id)`);
      }
    } else {
      localPatches.push(patch);
    }
  }
  for (const patch of kitManifest.patches) {
    if (!targetIds.has(patch.id)) errors.push(`target manifest missing canonical patch ${patch.id}`);
  }
  if (localPatches.length > 0) {
    errors.push(...validatePatchMetadata({ patches: localPatches }, targetVendorDir));
    for (const patch of localPatches) {
      for (const file of patch.files ?? []) {
        if (!existsSync(join(targetVendorDir, file))) errors.push(`target-local patch ${patch.id}: file missing: ${file}`);
      }
    }
  }
  if (!targetManifest.files || typeof targetManifest.files !== 'object') {
    errors.push('target manifest has no files map');
  } else {
    const expected = targetManifest.files;
    const expectedSet = new Set(Object.keys(expected));
    if (targetManifest.fileCount !== expectedSet.size) {
      errors.push(`target manifest fileCount ${targetManifest.fileCount} does not match files map (${expectedSet.size})`);
    }
    const actualFiles = walkFiles(targetVendorDir).filter(file => file !== MANIFEST_NAME);
    const actualSet = new Set(actualFiles);
    for (const file of expectedSet) {
      if (!actualSet.has(file)) errors.push(`target manifest lists missing file: ${file}`);
      else if (sha256File(join(targetVendorDir, file)) !== expected[file]) {
        errors.push(`target manifest hash mismatch: ${file} (update the target manifest after local patch/vendor edits)`);
      }
    }
    for (const file of actualFiles) {
      if (!expectedSet.has(file)) errors.push(`target manifest does not list file: ${file}`);
    }
  }
  return { errors, localPatches, localFiles: new Set(localPatches.flatMap(patch => patch.files ?? [])) };
}

function cmdVerify(arg) {
  const { errors, fileCount, manifest: kitManifest } = checkKit();
  if (errors.length) die('canonical kit vendor tree is drifted — run `node scripts/glide-fork-drift.mjs --check` first');
  const { root, vendorDir } = resolveLemonTarget(arg);
  if (!existsSync(vendorDir)) {
    console.error(`Glide fork parity FAILED for ${root}: vendor dir does not exist: ${vendorDir}`);
    console.error('\nFix: sync from the canonical kit tree with `node scripts/glide-fork-drift.mjs --sync <lemon-repo>`.');
    process.exit(1);
  }
  const targetRead = readTargetManifest(vendorDir);
  if (targetRead.error) {
    console.error(`Glide fork parity FAILED for ${root}: ${targetRead.error}`);
    process.exit(1);
  }
  const targetInfo = targetRead.manifest
    ? inspectTargetManifest(vendorDir, targetRead.manifest, kitManifest)
    : { errors: [], localPatches: [], localFiles: new Set() };
  const diff = compareTrees(vendorDir);
  const localPatches = targetInfo.localPatches;
  const localFiles = targetInfo.localFiles;
  const allowedDocs = localPatches.length > 0 ? new Set([MANIFEST_NAME, 'README.md']) : new Set();
  const unexplainedMissing = diff.missing;
  const unexplainedExtra = diff.extra.filter(file => !localFiles.has(file));
  const unexplainedChanged = diff.changed.filter(file => !localFiles.has(file) && !allowedDocs.has(file));
  const markerErrors = [];
  if (localPatches.length > 0) {
    for (const file of diff.changed.filter(file => localFiles.has(file))) {
      const targetText = readFileSync(join(vendorDir, file), 'utf8');
      for (const patch of kitManifest.patches) {
        for (const marker of patch.markers ?? []) {
          if (marker.file !== file) continue;
          for (const needle of marker.contains) {
            if (!targetText.includes(needle)) markerErrors.push(`canonical patch ${patch.id} marker lost from local-patched file ${file}: ${JSON.stringify(needle)}`);
          }
        }
      }
    }
  }
  const allErrors = [
    ...targetInfo.errors,
    ...markerErrors,
    ...(unexplainedMissing.length ? [`missing:\n    ${unexplainedMissing.join('\n    ')}`] : []),
    ...(unexplainedExtra.length ? [`extra:\n    ${unexplainedExtra.join('\n    ')}`] : []),
    ...(unexplainedChanged.length ? [`changed:\n    ${unexplainedChanged.join('\n    ')}`] : []),
  ];
  if (allErrors.length) {
    console.error(`Glide fork parity FAILED for ${root}:\n`);
    for (const error of allErrors) console.error(`  - ${error}`);
    if (localPatches.length === 0) {
      console.error('\nFix: sync from the canonical kit tree with `node scripts/glide-fork-drift.mjs --sync <lemon-repo>`.');
    } else {
      console.error(`\nTarget carries target-local patch(es): ${localPatches.map(patchLabel).join(', ')}.`);
      console.error('Restore canonical files, re-apply the local patches, and update the target manifest hashes.');
    }
    process.exit(1);
  }
  if (localPatches.length > 0) {
    console.log(`Glide fork parity OK — ${root} matches canonical kit patches (${fileCount} canonical files) plus target-local patch(es): ${localPatches.map(patchLabel).join(', ')}.`);
  } else {
    console.log(`Glide fork parity OK — ${root} matches the kit vendor tree (${fileCount} canonical files, ${diff.targetCount} in target incl. manifest).`);
  }
}

function copyTree(fromDir, toDir) {
  const files = walkFiles(fromDir);
  mkdirSync(toDir, { recursive: true });
  for (const file of files) {
    const src = join(fromDir, file);
    const dest = join(toDir, file);
    mkdirSync(dirname(dest), { recursive: true });
    copyFileSync(src, dest);
    chmodSync(dest, statSync(src).mode & 0o777);
  }
  return files.length;
}

function cmdSync(arg) {
  const { errors, fileCount, manifest: kitManifest } = checkKit();
  if (errors.length) {
    console.error('glide-fork: refusing to sync a drifted kit vendor tree:');
    for (const error of errors) console.error(`  - ${error}`);
    process.exit(1);
  }
  const { root, vendorDir } = resolveLemonTarget(arg);
  if (existsSync(vendorDir)) {
    // Still allow overwriting a drifted target (that is the point of sync), but
    // fail loudly if the path is somehow not a directory.
    if (!statSync(vendorDir).isDirectory()) die(`target vendor path is not a directory: ${vendorDir}`);
    const targetRead = readTargetManifest(vendorDir);
    if (targetRead.error) die(`refusing to sync ${root}: ${targetRead.error}`);
    if (targetRead.manifest?.patches) {
      const kitIds = new Set(kitManifest.patches.map(patch => patch.id));
      const localPatches = targetRead.manifest.patches.filter(patch => !kitIds.has(patch.id));
      if (localPatches.length > 0) {
        die(`refusing to sync ${root}: target carries target-local patch(es) ${localPatches.map(patchLabel).join(', ')}; a whole-tree sync would delete them. Preserve/re-apply them before syncing.`);
      }
    }
  }
  mkdirSync(dirname(vendorDir), { recursive: true });
  const staging = join(dirname(vendorDir), `.glide-data-grid.sync-${process.pid}`);
  const backup = join(dirname(vendorDir), `.glide-data-grid.backup-${process.pid}`);
  rmSync(staging, { recursive: true, force: true });
  rmSync(backup, { recursive: true, force: true });
  try {
    const copied = copyTree(VENDOR_DIR, staging);
    const hadOld = existsSync(vendorDir);
    if (hadOld) renameSync(vendorDir, backup);
    try {
      renameSync(staging, vendorDir);
    } catch (error) {
      if (hadOld && existsSync(backup) && !existsSync(vendorDir)) renameSync(backup, vendorDir);
      throw error;
    }
    if (hadOld) rmSync(backup, { recursive: true, force: true });
    const diff = compareTrees(vendorDir);
    if (diff === null || diff.missing.length || diff.extra.length || diff.changed.length) {
      die(`sync wrote ${copied} files but parity check still differs (this is a bug)`);
    }
    console.log(`Glide fork synced — ${root}: ${copied} files identical to the kit vendor tree (${fileCount} canonical files + ${MANIFEST_NAME}).`);
  } finally {
    rmSync(staging, { recursive: true, force: true });
    if (existsSync(backup) && existsSync(vendorDir)) rmSync(backup, { recursive: true, force: true });
  }
}

function cmdUpdateHashes() {
  const manifest = readManifest();
  const files = {};
  for (const file of walkFiles(VENDOR_DIR).filter(file => file !== MANIFEST_NAME)) {
    files[file] = sha256File(join(VENDOR_DIR, file));
  }
  const next = { ...manifest, fileCount: Object.keys(files).length, files };
  writeFileSync(MANIFEST_PATH, `${JSON.stringify(next, null, 2)}\n`);
  console.log(`Glide fork manifest updated — ${next.fileCount} files hashed.`);
  const { errors } = checkKit();
  if (errors.length) {
    console.error('glide-fork: manifest updated but the tree still has errors:');
    for (const error of errors) console.error(`  - ${error}`);
    process.exit(1);
  }
}

function usage() {
  console.log(`Usage:
  node scripts/glide-fork-drift.mjs --check
  node scripts/glide-fork-drift.mjs --verify <lemon-repo | vendor-dir>
  node scripts/glide-fork-drift.mjs --sync <lemon-repo>
  node scripts/glide-fork-drift.mjs --update-hashes

Canonical tree: ${VENDOR_DIR}
Manifest:      ${MANIFEST_PATH}`);
}

const [command, ...rest] = process.argv.slice(2);
if (!command || command === '--check' || command === 'check') {
  if (rest.length) die(`unexpected argument(s): ${rest.join(' ')}`);
  cmdCheck();
} else if (command === '--verify' || command === 'verify') {
  if (rest.length !== 1) die('--verify takes exactly one target path');
  cmdVerify(rest[0]);
} else if (command === '--sync' || command === 'sync') {
  if (rest.length !== 1) die('--sync takes exactly one target path');
  cmdSync(rest[0]);
} else if (command === '--update-hashes') {
  if (rest.length) die('--update-hashes takes no arguments');
  cmdUpdateHashes();
} else if (command === '--help' || command === '-h' || command === 'help') {
  usage();
} else {
  usage();
  die(`unknown command: ${command}`);
}
