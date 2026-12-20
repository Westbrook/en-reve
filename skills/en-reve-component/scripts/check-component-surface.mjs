#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const TAG_RE = /^en-[a-z0-9-]+$/;

function printHelp() {
  console.log(`Usage: node scripts/check-component-surface.mjs <en-tag> [--root <path>] [--json] [--help]

Verify the required library authoring surface for an En Reve element tag
(definition, define module, catalog entry, barrel export, delivery inventory,
purity of definition, and advisory README).

Arguments:
  <en-tag>        Custom element tag name (e.g. en-button, en-tag)

Options:
  --root <path>   Repository root directory
  --json          Output machine-readable JSON
  --help          Show this help message and exit

Examples:
  node scripts/check-component-surface.mjs en-button
  node scripts/check-component-surface.mjs en-tag --json`);
}

function fail(message) {
  console.error(`Error: ${message}`);
  process.exit(1);
}

function parseArgs(argv) {
  const opts = { tag: undefined, root: undefined, json: false, help: false };
  const positionals = [];
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') {
      opts.help = true;
    } else if (arg === '--json') {
      opts.json = true;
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
  if (positionals.length === 0) fail('Missing required <en-tag> argument');
  if (positionals.length > 1) fail(`Unexpected extra arguments: ${positionals.slice(1).join(' ')}`);
  opts.tag = positionals[0];
  if (!TAG_RE.test(opts.tag)) {
    fail(`Invalid tag "${opts.tag}": must match /^en-[a-z0-9-]+$/`);
  }
  return opts;
}

function findRoot(explicitRoot) {
  if (explicitRoot !== undefined) {
    const resolved = path.resolve(process.cwd(), explicitRoot);
    if (!fs.existsSync(resolved) || !fs.statSync(resolved).isDirectory()) {
      fail(`--root path does not exist or is not a directory: ${explicitRoot}`);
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

function stripComments(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/[^\n]*/g, '');
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const opts = parseArgs(process.argv.slice(2));
if (opts.help) {
  printHelp();
  process.exit(0);
}

const root = findRoot(opts.root);
const tagName = opts.tag;
const shortName = tagName.slice(3);
const checks = [];

// 1. definitionFile
const definitionRel = `packages/elements/src/definitions/${shortName}.ts`;
const definitionAbs = path.join(root, definitionRel);
const definitionExists = fs.existsSync(definitionAbs) && fs.statSync(definitionAbs).isFile();
checks.push({
  name: 'definitionFile',
  required: true,
  passed: definitionExists,
  detail: definitionExists ? `Found ${definitionRel}` : `Missing ${definitionRel}`,
});

// 2. defineFile
const defineRel = `packages/elements/src/define/${shortName}.ts`;
const defineAbs = path.join(root, defineRel);
const defineExists = fs.existsSync(defineAbs) && fs.statSync(defineAbs).isFile();
checks.push({
  name: 'defineFile',
  required: true,
  passed: defineExists,
  detail: defineExists ? `Found ${defineRel}` : `Missing ${defineRel}`,
});

// 3. catalogEntry
const catalogRel = 'packages/elements/src/catalog.ts';
const catalogAbs = path.join(root, catalogRel);
let catalogPassed = false;
let catalogDetail = `Missing ${catalogRel}`;
if (fs.existsSync(catalogAbs)) {
  const catalogSrc = fs.readFileSync(catalogAbs, 'utf8');
  const needle = `definitions/${shortName}.js`;
  catalogPassed = catalogSrc.includes(needle);
  catalogDetail = catalogPassed
    ? `${catalogRel} references ${needle}`
    : `${catalogRel} does not contain ${needle}`;
}
checks.push({
  name: 'catalogEntry',
  required: true,
  passed: catalogPassed,
  detail: catalogDetail,
});

// 4. barrelExport
const indexRel = 'packages/elements/src/index.ts';
const indexAbs = path.join(root, indexRel);
let barrelPassed = false;
let barrelDetail = `Missing ${indexRel}`;
if (fs.existsSync(indexAbs)) {
  const indexSrc = fs.readFileSync(indexAbs, 'utf8');
  const escaped = escapeRegExp(shortName);
  const exportRe = new RegExp(
    `export\\b[^;]*\\bfrom\\s*['"]\\./${escaped}(?:/index)?\\.js['"]`
  );
  barrelPassed = exportRe.test(indexSrc);
  barrelDetail = barrelPassed
    ? `${indexRel} exports from ./${shortName}.js (or ./${shortName}/index.js)`
    : `${indexRel} has no export from ./${shortName}.js or ./${shortName}/index.js`;
}
checks.push({
  name: 'barrelExport',
  required: true,
  passed: barrelPassed,
  detail: barrelDetail,
});

// 5. deliveryInventory
const inventoryRel = 'tooling/metadata/delivery-inventory.json';
const inventoryAbs = path.join(root, inventoryRel);
let inventoryPassed = false;
let inventoryDetail = `Missing ${inventoryRel}`;
if (fs.existsSync(inventoryAbs)) {
  try {
    const inventory = JSON.parse(fs.readFileSync(inventoryAbs, 'utf8'));
    const list = Array.isArray(inventory.components) ? inventory.components : [];
    inventoryPassed = list.some((entry) => entry?.tag === tagName);
    inventoryDetail = inventoryPassed
      ? `${inventoryRel} contains entry for ${tagName}`
      : `${inventoryRel} has no entry with tag === "${tagName}"`;
  } catch (err) {
    inventoryDetail = `Failed to parse ${inventoryRel}: ${err.message}`;
  }
}
checks.push({
  name: 'deliveryInventory',
  required: true,
  passed: inventoryPassed,
  detail: inventoryDetail,
});

// 6. pureDefinition
let purePassed = false;
let pureDetail = `Cannot check purity: ${definitionRel} is missing`;
if (definitionExists) {
  const defSrc = fs.readFileSync(definitionAbs, 'utf8');
  const stripped = stripComments(defSrc);
  const callsDefine = /\bcustomElements\.define\s*\(/.test(stripped);
  purePassed = !callsDefine;
  pureDetail = purePassed
    ? `${definitionRel} does not call customElements.define`
    : `${definitionRel} calls customElements.define (must stay pure)`;
}
checks.push({
  name: 'pureDefinition',
  required: true,
  passed: purePassed,
  detail: pureDetail,
});

// 7. readme (advisory)
const readmeRel = `packages/elements/src/${shortName}/README.md`;
const readmeAbs = path.join(root, readmeRel);
const readmeExists = fs.existsSync(readmeAbs) && fs.statSync(readmeAbs).isFile();
checks.push({
  name: 'readme',
  required: false,
  passed: readmeExists,
  detail: readmeExists
    ? `Found ${readmeRel}`
    : `Advisory: ${readmeRel} not found`,
});

const ok = checks.filter((c) => c.required).every((c) => c.passed);
const result = { tagName, shortName, ok, checks };

if (opts.json) {
  console.log(JSON.stringify(result, null, 2));
} else {
  console.log(`${tagName} (${shortName}): ${ok ? 'OK' : 'FAILED'}`);
  for (const check of checks) {
    const status = check.passed ? 'PASS' : check.required ? 'FAIL' : 'INFO';
    console.log(`  [${status}] ${check.name}${check.required ? '' : ' (advisory)'}: ${check.detail}`);
  }
}

process.exit(ok ? 0 : 1);
