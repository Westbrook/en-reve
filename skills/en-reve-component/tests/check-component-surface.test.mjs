import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const SCRIPT_PATH = fileURLToPath(new URL('../scripts/check-component-surface.mjs', import.meta.url));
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

describe('check-component-surface CLI', () => {
  it('prints help text and exits 0 with --help', () => {
    const res = runScript(['--help'], SKILL_DIR);
    assert.equal(res.status, 0, res.stderr);
    assert.ok((res.stdout + res.stderr).trim().length > 0);
  });

  it('validates en-button-group from the skill directory', () => {
    const res = runScript(['en-button-group', '--json'], SKILL_DIR);
    assert.equal(res.status, 0, res.stderr);
    const data = parseJsonOutput(res);

    assert.equal(data.tagName, 'en-button-group');
    assert.equal(data.shortName, 'button-group');
    assert.equal(data.ok, true);
    assert.ok(Array.isArray(data.checks) && data.checks.length > 0);
    for (const check of data.checks) {
      assert.equal(typeof check.name, 'string');
      assert.equal(typeof check.required, 'boolean');
      assert.equal(typeof check.passed, 'boolean');
      assert.equal(typeof check.detail, 'string');
      if (check.required) {
        assert.equal(check.passed, true, `Required check failed: ${check.name} (${check.detail})`);
      }
    }
  });

  it('validates en-stack from an arbitrary working directory with --root', () => {
    const res = runScript(['en-stack', '--root', REPO_ROOT, '--json'], tmpdir());
    assert.equal(res.status, 0, res.stderr);
    const data = parseJsonOutput(res);

    assert.equal(data.tagName, 'en-stack');
    assert.equal(data.shortName, 'stack');
    assert.equal(data.ok, true);
    assert.ok(Array.isArray(data.checks) && data.checks.length > 0);
  });

  it('exits non-zero for an invalid tag format without en- prefix', () => {
    const res = runScript(['stack', '--json'], SKILL_DIR);
    assert.notEqual(res.status, 0);
  });

  it('exits non-zero when no tag argument is provided', () => {
    const res = runScript([], SKILL_DIR);
    assert.notEqual(res.status, 0);
  });

  it('reports ok: false and exits non-zero for synthetic checkout missing component files', () => {
    const tmpRoot = mkdtempSync(join(tmpdir(), 'en-reve-component-missing-'));
    try {
      mkdirSync(join(tmpRoot, 'packages/elements/src'), { recursive: true });
      writeFileSync(join(tmpRoot, 'packages/elements/package.json'), JSON.stringify({ name: '@en-reve/elements' }));

      const res = runScript(['en-button-group', '--root', tmpRoot, '--json'], SKILL_DIR);
      assert.notEqual(res.status, 0);
      const data = parseJsonOutput(res);
      assert.equal(data.ok, false);
      assert.ok(Array.isArray(data.checks));
      assert.ok(data.checks.some((c) => !c.passed));
    } finally {
      rmSync(tmpRoot, { recursive: true, force: true });
    }
  });

  it('reports ok: false and exits non-zero when definitions call customElements.define', () => {
    const tmpRoot = mkdtempSync(join(tmpdir(), 'en-reve-component-define-'));
    try {
      mkdirSync(join(tmpRoot, 'packages/elements/src/broken-widget'), { recursive: true });
      mkdirSync(join(tmpRoot, 'packages/elements/src/definitions'), { recursive: true });
      mkdirSync(join(tmpRoot, 'packages/elements/src/define'), { recursive: true });

      writeFileSync(join(tmpRoot, 'packages/elements/package.json'), JSON.stringify({ name: '@en-reve/elements' }));
      writeFileSync(
        join(tmpRoot, 'packages/elements/src/broken-widget.ts'),
        "export { EnBrokenWidget } from './broken-widget/index.js';\n",
      );
      writeFileSync(
        join(tmpRoot, 'packages/elements/src/broken-widget/index.ts'),
        "export { EnBrokenWidget } from './element.js';\n",
      );
      writeFileSync(
        join(tmpRoot, 'packages/elements/src/broken-widget/element.ts'),
        "import { EnElement } from '../internal/en-element.js';\nexport class EnBrokenWidget extends EnElement {}\n",
      );
      writeFileSync(
        join(tmpRoot, 'packages/elements/src/broken-widget/template.ts'),
        "import { html } from 'lit';\nexport const brokenWidgetTemplate = () => html`<slot></slot>`;\n",
      );
      writeFileSync(
        join(tmpRoot, 'packages/elements/src/definitions/broken-widget.ts'),
        [
          "import { EnBrokenWidget } from '../broken-widget.js';",
          "customElements.define('en-broken-widget', EnBrokenWidget);",
          "export const brokenWidgetDefinition = { tagName: 'en-broken-widget', elementClass: EnBrokenWidget };",
        ].join('\n'),
      );
      writeFileSync(
        join(tmpRoot, 'packages/elements/src/define/broken-widget.ts'),
        [
          "import { registerDefinition } from '@en-reve/primitives/interactions/registration.js';",
          "import { brokenWidgetDefinition } from '../definitions/broken-widget.js';",
          'registerDefinition(customElements, brokenWidgetDefinition);',
        ].join('\n'),
      );

      const res = runScript(['en-broken-widget', '--root', tmpRoot, '--json'], SKILL_DIR);
      assert.notEqual(res.status, 0);
      const data = parseJsonOutput(res);
      assert.equal(data.ok, false);
      assert.ok(Array.isArray(data.checks));
      assert.ok(data.checks.some((c) => !c.passed));
    } finally {
      rmSync(tmpRoot, { recursive: true, force: true });
    }
  });
});
