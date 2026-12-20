#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const TAG_RE = /^en-[a-z0-9-]+$/;
const SKILL_NAME_RE = /^en-reve-[a-z0-9-]+$/;

function printHelp() {
  console.log(`Usage: node scripts/verify-doc-surface.mjs [--tag <en-tag>] [--root <path>] [--json] [--help]

Validate skills/catalog.json and each skill's SKILL.md frontmatter, and
optionally verify documentation coverage for an En Reve element tag in
apps/docs/src/examples.ts, apps/docs/src/app.ts, and
apps/docs/scripts/api-control-targets.mjs.

Options:
  --tag <en-tag>  Optional custom element tag to check for docs coverage
  --root <path>   Repository root directory
  --json          Output machine-readable JSON
  --help          Show this help message and exit

Examples:
  node scripts/verify-doc-surface.mjs
  node scripts/verify-doc-surface.mjs --tag en-button --json
  node scripts/verify-doc-surface.mjs --tag en-tag --json`);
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
    } else if (arg === '--tag') {
      const next = argv[++i];
      if (!next || next.startsWith('-')) fail('Missing value for --tag');
      opts.tag = next;
    } else if (arg.startsWith('--tag=')) {
      const val = arg.slice('--tag='.length);
      if (!val) fail('Missing value for --tag');
      opts.tag = val;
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
  if (opts.tag !== undefined && !TAG_RE.test(opts.tag)) {
    fail(`Invalid --tag "${opts.tag}": must match /^en-[a-z0-9-]+$/`);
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

function parseFrontmatter(content) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(content);
  if (!match) return null;
  const fields = {};
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim() || line.trimStart().startsWith('#')) continue;
    const kv = /^([A-Za-z0-9_-]+)\s*:\s*(.*)$/.exec(line);
    if (kv) {
      let val = kv[2].trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      fields[kv[1]] = val;
    }
  }
  return fields;
}

function validateCatalog(root) {
  const errors = [];
  const catalogPath = path.join(root, 'skills/catalog.json');
  if (!fs.existsSync(catalogPath)) {
    return { valid: false, skillCount: 0, errors: ['Missing skills/catalog.json'] };
  }
  let catalog;
  try {
    catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
  } catch (err) {
    return { valid: false, skillCount: 0, errors: [`Invalid JSON in skills/catalog.json: ${err.message}`] };
  }

  if (catalog?.schemaVersion !== 1) {
    errors.push(`Expected schemaVersion === 1, got ${JSON.stringify(catalog?.schemaVersion)}`);
  }
  if (!Array.isArray(catalog?.skills)) {
    errors.push('Expected catalog.skills to be an array');
    return { valid: false, skillCount: 0, errors };
  }

  const seenNames = new Set();
  for (let i = 0; i < catalog.skills.length; i++) {
    const entry = catalog.skills[i];
    const name = entry?.name;
    if (typeof name !== 'string' || !SKILL_NAME_RE.test(name)) {
      errors.push(`Skill at index ${i} has invalid name: ${JSON.stringify(name)}`);
      continue;
    }
    if (seenNames.has(name)) {
      errors.push(`Duplicate skill name in catalog.json: "${name}"`);
      continue;
    }
    seenNames.add(name);

    const skillMdPath = path.join(root, 'skills', name, 'SKILL.md');
    if (!fs.existsSync(skillMdPath) || !fs.statSync(skillMdPath).isFile()) {
      errors.push(`Missing SKILL.md for "${name}" at skills/${name}/SKILL.md`);
      continue;
    }
    const md = fs.readFileSync(skillMdPath, 'utf8');
    const fm = parseFrontmatter(md);
    if (!fm) {
      errors.push(`skills/${name}/SKILL.md is missing valid YAML frontmatter`);
      continue;
    }
    if (!fm.name || fm.name !== name) {
      errors.push(`skills/${name}/SKILL.md frontmatter name "${fm.name ?? ''}" does not match "${name}"`);
    }
    if (!fm.description || !fm.description.trim()) {
      errors.push(`skills/${name}/SKILL.md frontmatter is missing a non-empty description`);
    }
  }

  return {
    valid: errors.length === 0,
    skillCount: catalog.skills.length,
    errors,
  };
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function checkTagCoverage(root, tag) {
  const boundaryRe = new RegExp(`(?<![a-z0-9-])${escapeRegExp(tag)}(?![a-z0-9-])`);
  const examplesPath = path.join(root, 'apps/docs/src/examples.ts');
  const appPath = path.join(root, 'apps/docs/src/app.ts');
  const targetsPath = path.join(root, 'apps/docs/scripts/api-control-targets.mjs');

  const specimenIds = [];
  let inExamples = false;
  if (fs.existsSync(examplesPath)) {
    const examplesSrc = fs.readFileSync(examplesPath, 'utf8');
    inExamples = boundaryRe.test(examplesSrc);
    const specimenRe = /\{\s*id:\s*["']([a-z0-9-]+)["'][^}]*\btags:\s*["']([^"']+)["']/g;
    for (const m of examplesSrc.matchAll(specimenRe)) {
      if (boundaryRe.test(m[2])) {
        specimenIds.push(m[1]);
      }
    }
  }

  let inApiControlTargets = false;
  let apiControlCaseId = null;
  if (fs.existsSync(targetsPath)) {
    try {
      const mod = await import(pathToFileURL(targetsPath).href);
      const entry = mod.apiControlTargets?.[tag];
      if (entry) {
        inApiControlTargets = true;
        apiControlCaseId = entry.caseId ?? null;
        if (apiControlCaseId && !specimenIds.includes(apiControlCaseId)) {
          specimenIds.push(apiControlCaseId);
        }
      }
    } catch {
      const targetsSrc = fs.readFileSync(targetsPath, 'utf8');
      const targetMatch = new RegExp(
        `['"]${escapeRegExp(tag)}['"]\\s*:\\s*target\\(\\s*['"]([a-z0-9-]+)['"]`
      ).exec(targetsSrc);
      if (targetMatch) {
        inApiControlTargets = true;
        apiControlCaseId = targetMatch[1];
        if (!specimenIds.includes(apiControlCaseId)) {
          specimenIds.push(apiControlCaseId);
        }
      }
    }
  }

  let inApp = false;
  const appSpecimenIds = [];
  if (fs.existsSync(appPath)) {
    const appSrc = fs.readFileSync(appPath, 'utf8');
    if (boundaryRe.test(appSrc)) {
      inApp = true;
    }
    for (const id of specimenIds) {
      const specCallRe = new RegExp(`specimen\\(\\s*["']${escapeRegExp(id)}["']\\s*\\)`);
      if (specCallRe.test(appSrc)) {
        inApp = true;
        appSpecimenIds.push(id);
      }
    }
  }

  return {
    tagName: tag,
    inExamples,
    inApiControlTargets,
    inApp,
    specimenIds,
    appSpecimenIds,
    apiControlCaseId,
  };
}

const opts = parseArgs(process.argv.slice(2));
if (opts.help) {
  printHelp();
  process.exit(0);
}

const root = findRoot(opts.root);
const catalog = validateCatalog(root);
const tagCoverage = opts.tag ? await checkTagCoverage(root, opts.tag) : null;
const ok =
  catalog.valid &&
  (!tagCoverage || (tagCoverage.inExamples && tagCoverage.inApiControlTargets));

const result = { ok, catalog, tagCoverage };

if (opts.json) {
  console.log(JSON.stringify(result, null, 2));
} else {
  console.log(`Docs & catalog surface: ${ok ? 'OK' : 'FAILED'}`);
  console.log(`  Catalog valid: ${catalog.valid} (${catalog.skillCount} skills)`);
  for (const err of catalog.errors) {
    console.log(`    [ERROR] ${err}`);
  }
  if (tagCoverage) {
    console.log(`  Tag coverage for ${tagCoverage.tagName}:`);
    console.log(`    examples.ts:            ${tagCoverage.inExamples}`);
    console.log(`    api-control-targets:    ${tagCoverage.inApiControlTargets}${tagCoverage.apiControlCaseId ? ` (caseId: ${tagCoverage.apiControlCaseId})` : ''}`);
    console.log(`    app.ts:                 ${tagCoverage.inApp}`);
    console.log(`    specimenIds:            ${tagCoverage.specimenIds.join(', ') || 'none'}`);
  }
}

process.exit(ok ? 0 : 1);
