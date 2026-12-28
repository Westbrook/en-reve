import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { generateServiceWorker, writeServiceWorker } from './service-worker.mjs';

test('generateServiceWorker produces scope-relative offline caching with cache-first assets and network-first HTML', () => {
  const code = generateServiceWorker({ version: 'abc123def456' });
  assert.match(code, /CACHE_NAME = "en-reve-docs-abc123def456"/);
  assert.match(code, /self\.registration\.scope/);
  assert.match(code, /rel\.startsWith\('assets\/'\)/);
  assert.match(code, /url\.origin !== scope\.origin \|\| !url\.pathname\.startsWith\(scope\.pathname\)/);
  assert.match(code, /caches\.delete\(name\)/);
  assert.throws(() => generateServiceWorker({ version: '' }));
});

test('writeServiceWorker hashes built files deterministically and filters precache paths to existing files', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'en-sw-test-'));
  try {
    await mkdir(join(dir, 'assets/dsd'), { recursive: true });
    await mkdir(join(dir, 'legacy'), { recursive: true });
    await writeFile(join(dir, 'index.html'), '<!doctype html><title>En Reve</title>');
    await writeFile(join(dir, 'manifest.json'), '{"name":"En Reve"}');
    await writeFile(join(dir, 'legacy/showcase.html'), '<!doctype html><title>Showcase</title>');
    await writeFile(join(dir, 'assets/dsd/deadbeef1234.css'), ':host{display:block}');

    const first = await writeServiceWorker({ outputRoot: dir });
    const second = await writeServiceWorker({ outputRoot: dir });
    assert.equal(first.version, second.version);
    assert.equal(first.version.length, 12);
    assert.equal(first.precacheCount, 3); // ./, manifest.json, legacy/showcase.html

    const written = await readFile(join(dir, 'sw.js'), 'utf8');
    assert.match(written, new RegExp(`en-reve-docs-${first.version}`));
    assert.match(written, /"legacy\/showcase\.html"/);
    assert.doesNotMatch(written, /"legacy\/workflows\.html"/);

    // Mutating a built asset changes the deterministic cache version.
    await writeFile(join(dir, 'assets/dsd/deadbeef1234.css'), ':host{display:grid}');
    const third = await writeServiceWorker({ outputRoot: dir });
    assert.notEqual(third.version, first.version);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
