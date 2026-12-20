import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const SCRIPT_PATH = fileURLToPath(new URL('../scripts/verify-doc-surface.mjs', import.meta.url));
const SKILL_DIR = fileURLToPath(new URL('..', import.meta.url));
const REPO_ROOT = fileURLToPath(new URL('../../../', import.meta.url));

function runScript(args, cwd = REPO_ROOT) {
  return spawnSync(process.execPath, [SCRIPT_PATH, ...args], {
    cwd,
    encoding: 'utf8',
  });
}

function parseJsonOutput(res) {
  assert.ok(res.stdout.trim().length > 0, `Expected JSON on stdout, got stderr: ${res.stderr}`);
  return JSON.parse(res.stdout);
}

describe('verify-doc-surface CLI', () => {
  it('prints help text and exits 0 with --help', () => {
    const res = runScript(['--help'], SKILL_DIR);
    assert.equal(res.status, 0, res.stderr);
    assert.ok((res.stdout + res.stderr).trim().length > 0);
  });

  it('verifies the repo catalog and en-button-group doc coverage from the skill directory', () => {
    const res = runScript(['--tag', 'en-button-group', '--json'], SKILL_DIR);
    assert.equal(res.status, 0, res.stderr);
    const data = parseJsonOutput(res);

    assert.equal(data.ok, true);
    assert.equal(typeof data.catalog, 'object');
    assert.ok(data.catalog !== null);
    assert.equal(data.catalog.valid, true);
    assert.equal(data.catalog.skillCount, 7);
    assert.ok(Array.isArray(data.catalog.errors));
    assert.equal(data.catalog.errors.length, 0);
    assert.ok(data.tagCoverage);
  });

  it('verifies the repo catalog from an arbitrary working directory with --root', () => {
    const res = runScript(['--root', REPO_ROOT, '--json'], tmpdir());
    assert.equal(res.status, 0, res.stderr);
    const data = parseJsonOutput(res);

    assert.equal(data.ok, true);
    assert.equal(data.catalog.valid, true);
    assert.equal(data.catalog.skillCount, 7);
  });

  it('exits non-zero for an unknown --tag', () => {
    const res = runScript(['--tag', 'en-nonexistent-xyz', '--json'], SKILL_DIR);
    assert.notEqual(res.status, 0);
  });

  it('exits non-zero for an invalid --tag format', () => {
    const res = runScript(['--tag', 'button-group', '--json'], SKILL_DIR);
    assert.notEqual(res.status, 0);
  });

  it('reports catalog.valid: false and exits non-zero for synthetic invalid skills/catalog.json', () => {
    const tmpRoot = mkdtempSync(join(tmpdir(), 'en-reve-doc-invalid-catalog-'));
    try {
      mkdirSync(join(tmpRoot, 'skills'), { recursive: true });
      writeFileSync(
        join(tmpRoot, 'skills/catalog.json'),
        JSON.stringify({
          schemaVersion: 1,
          skills: [
            {
              name: 'en-reve-missing',
              title: 'Missing skill',
            },
          ],
        }),
      );

      const res = runScript(['--root', tmpRoot, '--json'], SKILL_DIR);
      assert.notEqual(res.status, 0);
      const data = parseJsonOutput(res);
      assert.equal(data.ok, false);
      assert.equal(data.catalog.valid, false);
      assert.ok(Array.isArray(data.catalog.errors) && data.catalog.errors.length > 0);
    } finally {
      rmSync(tmpRoot, { recursive: true, force: true });
    }
  });

  it('exits non-zero when --root is missing skills/catalog.json', () => {
    const emptyDir = mkdtempSync(join(tmpdir(), 'en-reve-doc-empty-'));
    try {
      const res = runScript(['--root', emptyDir, '--json'], SKILL_DIR);
      assert.notEqual(res.status, 0);
    } finally {
      rmSync(emptyDir, { recursive: true, force: true });
    }
  });
});
