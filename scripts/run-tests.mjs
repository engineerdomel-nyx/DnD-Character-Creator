import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const srcDir = path.join(projectRoot, 'src');

function collectTestFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectTestFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith('.test.ts')) {
      results.push(path.relative(projectRoot, fullPath));
    }
  }
  return results.sort();
}

const extraArgs = process.argv.slice(2);
const testFiles = extraArgs.length > 0 ? extraArgs : collectTestFiles(srcDir);

if (testFiles.length === 0) {
  console.error('No *.test.ts files found under src/.');
  process.exit(1);
}

const tsxBin = path.join(
  projectRoot,
  'node_modules',
  '.bin',
  process.platform === 'win32' ? 'tsx.cmd' : 'tsx'
);

const command = fs.existsSync(tsxBin) ? tsxBin : 'npx';
const args = fs.existsSync(tsxBin)
  ? ['--test', ...testFiles]
  : ['--yes', 'tsx', '--test', ...testFiles];

const result = spawnSync(command, args, {
  cwd: projectRoot,
  stdio: 'inherit',
  shell: process.platform === 'win32',
});

process.exit(result.status ?? 1);
