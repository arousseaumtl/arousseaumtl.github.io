#!/usr/bin/env node
// Build the site, sync the built files to the repo root, and (optionally) commit + push.
//
// GitHub Pages is configured as "Deploy from a branch: main", so the site is
// served directly from the repo root. This script keeps the root in sync with
// the latest `astro build` output.
//
// Usage:
//   node scripts/publish.mjs            build + sync to root + git add
//   node scripts/publish.mjs deploy     additionally commit + push
//   node scripts/publish.mjs deploy "Custom commit message"

import { spawnSync } from 'node:child_process';
import { cpSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const mode = process.argv[2] ?? '';
const commitMessage = process.argv.slice(3).join(' ') || 'Site update';

function run(cmd, args) {
  const r = spawnSync(cmd, args, { cwd: root, stdio: 'inherit' });
  if (r.status !== 0) {
    console.error(`\n${cmd} ${args.join(' ')} failed (exit ${r.status}) — aborting.`);
    process.exit(r.status ?? 1);
  }
}

console.log('→ astro build');
run('npm', ['run', 'build']);

console.log('→ syncing dist/ to repo root');
rmSync(path.join(root, '_astro'), { recursive: true, force: true });
cpSync(path.join(root, 'dist'), root, { recursive: true });

console.log('→ staging changes');
run('git', ['add', '-A']);

if (mode !== 'deploy') {
  console.log('\nStaged. Commit and push when ready:');
  console.log('  git commit -m "Your message" && git push');
  process.exit(0);
}

const staged = spawnSync('git', ['diff', '--cached', '--quiet'], { cwd: root });
if (staged.status === 0) {
  console.log('\nNothing to commit — root is already in sync.');
  process.exit(0);
}

console.log(`→ committing: "${commitMessage}"`);
run('git', ['commit', '-m', commitMessage]);
console.log('→ pushing to main');
run('git', ['push', 'origin', 'main']);
console.log('\nDeployed: https://cv.arousseau.net (live within ~1 minute)');
