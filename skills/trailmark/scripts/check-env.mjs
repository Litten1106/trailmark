#!/usr/bin/env node
/**
 * Check Node/npx/pnpm availability for Trailmark workflow.
 */
const checks = [
  { cmd: 'node -v', name: 'Node.js', required: true },
  { cmd: 'npx -v', name: 'npx', required: true },
  { cmd: 'pnpm -v', name: 'pnpm', required: false },
];

import { execSync } from 'node:child_process';

let ok = true;
for (const { cmd, name, required } of checks) {
  try {
    const out = execSync(cmd, { encoding: 'utf8' }).trim();
    console.log(`✓ ${name}: ${out}`);
  } catch {
    const mark = required ? '✗' : '⚠';
    console.log(`${mark} ${name}: not found`);
    if (required) ok = false;
  }
}

if (!ok) {
  console.log('\nInstall Node.js 18+ from https://nodejs.org');
  console.log('Then: npm i -g pnpm');
  process.exit(1);
}

console.log('\nEnvironment ready for Trailmark.');
