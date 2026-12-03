import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createDSDStylesExternalizer } from './dsd-styles.mjs';

test('externalizes and deduplicates repeated DSD static styles with project base', async () => {
  const outputRoot = await mkdtemp(join(tmpdir(), 'en-dsd-styles-'));
  try {
    const externalize = createDSDStylesExternalizer({ outputRoot, base: '/en-reve/' });
    const cssA = ':host{display:inline-flex}';
    const cssB = ':host{display:block}';
    const html = [
      `<en-button><template shadowrootmode="open"><style data-en-static-styles="v1">${cssA}</style><button>A</button></template></en-button>`,
      `<en-button><template shadowrootmode="open"><style data-en-static-styles="v1">${cssA}</style><button>B</button></template></en-button>`,
      `<en-card><template shadowrootmode="open"><style data-en-static-styles="v1">${cssB}</style><slot></slot></template></en-card>`,
      `<style>.page-style{color:red}</style>`,
    ].join('');

    const result = await externalize(html);
    assert.equal(result.externalizedCount, 3);
    assert.equal(result.uniqueFiles, 2);
    assert.match(result.html, /<style>\.page-style\{color:red\}<\/style>/);
    const links = [...result.html.matchAll(/<link rel="stylesheet" href="(\/en-reve\/assets\/dsd\/([a-f0-9]{12})\.css)" data-en-static-styles="v1">/g)];
    assert.equal(links.length, 3);
    assert.equal(links[0][1], links[1][1]);
    assert.notEqual(links[0][1], links[2][1]);
    assert.equal(await readFile(join(outputRoot, 'assets/dsd', `${links[0][2]}.css`), 'utf8'), cssA);
    assert.equal(await readFile(join(outputRoot, 'assets/dsd', `${links[2][2]}.css`), 'utf8'), cssB);
  } finally {
    await rm(outputRoot, { recursive: true, force: true });
  }
});
