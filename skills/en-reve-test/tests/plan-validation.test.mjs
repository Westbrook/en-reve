import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const SCRIPT_PATH = fileURLToPath(new URL('../scripts/plan-validation.mjs', import.meta.url));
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

describe('plan-validation CLI', () => {
  it('prints help text and exits 0 with --help', () => {
    const res = runScript(['--help'], SKILL_DIR);
    assert.equal(res.status, 0, res.stderr);
    assert.ok((res.stdout + res.stderr).trim().length > 0);
  });

  it('defaults to the fast pathway and a non-existent outputDir from the skill directory', () => {
    const res = runScript(['--json'], SKILL_DIR);
    assert.equal(res.status, 0, res.stderr);
    const data = parseJsonOutput(res);

    assert.deepEqual(data.pathways, ['fast']);
    assert.equal(typeof data.outputDir, 'string');
    assert.ok(data.outputDir.length > 0);
    assert.equal(existsSync(data.outputDir), false, `Expected fresh non-existing outputDir: ${data.outputDir}`);
    assert.equal(typeof data.planCommand, 'string');
    assert.ok(data.planCommand.length > 0);
    assert.equal(typeof data.runCommand, 'string');
    assert.ok(data.runCommand.includes('with-toolchain.sh'), `Expected with-toolchain.sh in runCommand: ${data.runCommand}`);
  });

  it('maps changed files in tokens and docs to their pathways', () => {
    const res = runScript(
      ['--files', 'packages/tokens/src/source.ts,apps/docs/src/app.ts', '--root', REPO_ROOT, '--json'],
      tmpdir(),
    );
    assert.equal(res.status, 0, res.stderr);
    const data = parseJsonOutput(res);

    assert.ok(Array.isArray(data.pathways));
    assert.ok(data.pathways.includes('tokens'), `Expected tokens pathway in ${JSON.stringify(data.pathways)}`);
    assert.ok(data.pathways.includes('docs'), `Expected docs pathway in ${JSON.stringify(data.pathways)}`);
    assert.equal(existsSync(data.outputDir), false);
    assert.ok(data.runCommand.includes('with-toolchain.sh'));
  });

  it('accepts explicit valid pathways', () => {
    const res = runScript(['--pathways', 'api,theme', '--json'], SKILL_DIR);
    assert.equal(res.status, 0, res.stderr);
    const data = parseJsonOutput(res);

    assert.ok(data.pathways.includes('api'));
    assert.ok(data.pathways.includes('theme'));
    assert.equal(existsSync(data.outputDir), false);
  });

  it('exits non-zero for an unknown pathway', () => {
    const res = runScript(['--pathways', 'bogus', '--json'], SKILL_DIR);
    assert.notEqual(res.status, 0);
  });

  it('exits non-zero when --pathways is missing its value', () => {
    const res = runScript(['--pathways'], SKILL_DIR);
    assert.notEqual(res.status, 0);
  });

  it('exits non-zero when --root points to an empty directory', () => {
    const emptyDir = mkdtempSync(join(tmpdir(), 'en-reve-test-empty-'));
    try {
      const res = runScript(['--root', emptyDir, '--json'], SKILL_DIR);
      assert.notEqual(res.status, 0);
    } finally {
      rmSync(emptyDir, { recursive: true, force: true });
    }
  });
});
