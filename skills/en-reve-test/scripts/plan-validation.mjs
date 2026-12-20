#!/usr/bin/env node
import { randomBytes } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const KNOWN_PATHWAYS = ['fast', 'tokens', 'tooling', 'api', 'theme', 'probes', 'release', 'docs', 'union'];
const KNOWN_SET = new Set(KNOWN_PATHWAYS);

function printHelp() {
  console.log(`Usage: node scripts/plan-validation.mjs [--pathways <csv>] [--files <csv>] [--root <path>] [--json] [--help]

Resolve En Reve validation pathways, generate a fresh non-existing
EN_EXECUTION_OUTPUT path, and emit plan and run commands.

Options:
  --pathways <csv>  Comma-separated pathway names (${KNOWN_PATHWAYS.join(', ')})
  --files <csv>     Comma-separated changed file paths used to infer pathways
  --root <path>     Repository root directory
  --json            Output machine-readable JSON
  --help            Show this help message and exit

Examples:
  node scripts/plan-validation.mjs
  node scripts/plan-validation.mjs --files packages/tokens/src/source.ts,apps/docs/src/app.ts --json
  node scripts/plan-validation.mjs --pathways fast,api --json`);
}

function fail(message) {
  console.error(`Error: ${message}`);
  process.exit(1);
}

function parseCsv(value, flagName) {
  if (!value || !value.trim()) fail(`Empty value for ${flagName}`);
  const items = value
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (items.length === 0) fail(`No valid items in ${flagName}`);
  return items;
}

function parseArgs(argv) {
  const opts = { pathways: [], files: [], root: undefined, json: false, help: false };
  const positionals = [];
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      opts.help = true;
    } else if (arg === '--json') {
      opts.json = true;
    } else if (arg === '--pathways') {
      const next = argv[++i];
      if (!next || next.startsWith('-')) fail('Missing value for --pathways');
      opts.pathways.push(...parseCsv(next, '--pathways'));
    } else if (arg.startsWith('--pathways=')) {
      opts.pathways.push(...parseCsv(arg.slice('--pathways='.length), '--pathways'));
    } else if (arg === '--files') {
      const next = argv[++i];
      if (!next || next.startsWith('-')) fail('Missing value for --files');
      opts.files.push(...parseCsv(next, '--files'));
    } else if (arg.startsWith('--files=')) {
      opts.files.push(...parseCsv(arg.slice('--files='.length), '--files'));
    } else if (arg === '--root') {
      const next = argv[++i];
      if (!next || next.startsWith('-')) fail('Missing value for --root');
      opts.root = next;
    } else if (arg.startsWith('--root=')) {
      const val = arg.slice('--root='.length);
      if (!val) fail('Missing value for --root');
      opts.root = val;
    } else if (arg.startsWith('-')) {
      fail(`Unknown flag: ${arg}`);
    } else {
      positionals.push(arg);
    }
  }
  if (opts.help) return opts;
  if (positionals.length > 0) {
    fail(`Unexpected positional arguments: ${positionals.join(' ')}`);
  }
  return opts;
}

function findRoot(explicitRoot) {
  if (explicitRoot !== undefined) {
    const resolved = path.resolve(process.cwd(), explicitRoot);
    if (!fs.existsSync(resolved) || !fs.statSync(resolved).isDirectory()) {
      fail(`--root path does not exist or is not a directory: ${explicitRoot}`);
    }
    if (
      !fs.existsSync(path.join(resolved, 'package.json')) &&
      !fs.existsSync(path.join(resolved, 'tooling/test-pipeline/with-toolchain.sh'))
    ) {
      fail(`--root does not look like an En Reve checkout (missing package.json / tooling/test-pipeline/with-toolchain.sh): ${explicitRoot}`);
    }
    return resolved;
  }
  const scriptDir = import.meta.dirname ?? path.dirname(fileURLToPath(import.meta.url));
  const starts = [process.cwd(), scriptDir];
  for (const start of starts) {
    let dir = path.resolve(start);
    while (true) {
      if (
        fs.existsSync(path.join(dir, 'packages/elements/package.json')) ||
        fs.existsSync(path.join(dir, 'skills/catalog.json'))
      ) {
        return dir;
      }
      const parent = path.dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
  }
  return path.resolve(process.cwd());
}

function inferPathwayFromFile(filePath, root) {
  let normalized = filePath.replaceAll('\\', '/').replace(/^\.\//, '');
  const abs = path.isAbsolute(filePath) ? path.resolve(filePath) : null;
  if (abs && abs.startsWith(root.replaceAll('\\', '/') + '/')) {
    normalized = abs.slice(root.length + 1);
  }
  if (normalized === 'packages/tokens' || normalized.startsWith('packages/tokens/')) return 'tokens';
  if (
    normalized === 'packages/styles' || normalized.startsWith('packages/styles/') ||
    normalized === 'packages/primitives' || normalized.startsWith('packages/primitives/') ||
    normalized === 'packages/elements' || normalized.startsWith('packages/elements/') ||
    normalized === 'packages/ssr' || normalized.startsWith('packages/ssr/')
  ) {
    return 'fast';
  }
  if (normalized === 'apps/docs' || normalized.startsWith('apps/docs/')) return 'docs';
  if (normalized === 'tooling' || normalized.startsWith('tooling/')) return 'tooling';
  if (normalized === 'probes' || normalized.startsWith('probes/')) return 'probes';
  return null;
}

function createFreshOutputDir() {
  for (let attempt = 0; attempt < 32; attempt++) {
    const candidate = `/tmp/en-reve-exec-${Date.now()}-${randomBytes(4).toString('hex')}`;
    if (!fs.existsSync(candidate)) return candidate;
  }
  fail('Could not allocate a non-existing EN_EXECUTION_OUTPUT path under /tmp');
}

function buildRunCommand(pathways, outputDir) {
  const prefix = `EN_EXECUTION_OUTPUT=${outputDir} tooling/test-pipeline/with-toolchain.sh`;
  if (pathways.length === 1) {
    const [single] = pathways;
    if (single === 'docs') {
      return `${prefix} npm run test:workflows -w @en-reve/docs`;
    }
    return `${prefix} npm run test:${single}`;
  }
  if (pathways.includes('union')) {
    return `${prefix} npm run test:union`;
  }
  const mapped = pathways.map((p) => (p === 'docs' ? 'docs-workflows' : p));
  return `${prefix} node tooling/testing/invoke.mjs comprehensive --pathways=${mapped.join(',')}`;
}

const opts = parseArgs(process.argv.slice(2));
if (opts.help) {
  printHelp();
  process.exit(0);
}

const root = findRoot(opts.root);

for (const pathway of opts.pathways) {
  if (!KNOWN_SET.has(pathway)) {
    fail(`Unknown pathway "${pathway}". Known pathways: ${KNOWN_PATHWAYS.join(', ')}`);
  }
}

const inferred = [];
for (const file of opts.files) {
  const p = inferPathwayFromFile(file, root);
  if (p) inferred.push(p);
}

const merged = [];
const seen = new Set();
for (const p of [...inferred, ...opts.pathways]) {
  if (!seen.has(p)) {
    seen.add(p);
    merged.push(p);
  }
}

const pathways = merged.length > 0 ? merged : ['fast'];
const outputDir = createFreshOutputDir();
const planCommand = `tooling/test-pipeline/with-toolchain.sh npm run test:plan -- --pathways=${pathways.join(',')}`;
const runCommand = buildRunCommand(pathways, outputDir);

const result = { pathways, outputDir, planCommand, runCommand };

if (opts.json) {
  console.log(JSON.stringify(result, null, 2));
} else {
  console.log(`Pathways:    ${result.pathways.join(', ')}`);
  console.log(`Output dir:  ${result.outputDir}`);
  console.log(`Plan cmd:    ${result.planCommand}`);
  console.log(`Run cmd:     ${result.runCommand}`);
}
