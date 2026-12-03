import { createHash } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const STATIC_STYLE_PATTERN = /<style\s+data-en-static-styles="v1">([\s\S]*?)<\/style>/g;

/**
 * Externalizes repeated Declarative Shadow DOM `<style data-en-static-styles="v1">`
 * blocks into deduplicated, content-hashed CSS files under `<outputRoot>/assets/dsd/`.
 *
 * This eliminates multi-megabyte inline stylesheet duplication across SSR documents
 * (e.g., 12+ MB of repeated component styles in the sticker sheet) while preserving
 * zero-JS Declarative Shadow DOM styling and `StaticStylesController` hydration adoption.
 */
export function createDSDStylesExternalizer({ outputRoot, base = '/' }) {
  const dir = resolve(outputRoot, 'assets/dsd');
  const written = new Map();
  let dirReady = false;

  async function ensureFile(css) {
    const hash = createHash('sha256').update(css).digest('hex').slice(0, 12);
    const href = `${base}assets/dsd/${hash}.css`;
    if (!written.has(hash)) {
      if (!dirReady) {
        await mkdir(dir, { recursive: true });
        dirReady = true;
      }
      await writeFile(resolve(dir, `${hash}.css`), css);
      written.set(hash, Buffer.byteLength(css));
    }
    return { hash, href };
  }

  return async function externalizeDSDStyles(html) {
    let matches = 0;
    let inlineBytes = 0;
    const pending = [];
    const seen = new Map();

    for (const match of html.matchAll(STATIC_STYLE_PATTERN)) {
      matches++;
      inlineBytes += Buffer.byteLength(match[0]);
      const css = match[1];
      if (!seen.has(css)) {
        const promise = ensureFile(css);
        seen.set(css, promise);
        pending.push(promise);
      }
    }
    if (!matches) return { html, externalizedCount: 0, uniqueFiles: written.size, savedBytes: 0 };

    await Promise.all(pending);
    const resolved = new Map();
    for (const [css, promise] of seen) {
      resolved.set(css, (await promise).href);
    }

    const next = html.replace(STATIC_STYLE_PATTERN, (_all, css) => {
      const href = resolved.get(css);
      return `<link rel="stylesheet" href="${href}" data-en-static-styles="v1">`;
    });

    return {
      html: next,
      externalizedCount: matches,
      uniqueFiles: written.size,
      savedBytes: Buffer.byteLength(html) - Buffer.byteLength(next),
      inlineBytes,
    };
  };
}
