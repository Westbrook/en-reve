import { unsafeCSS, type CSSResult } from 'lit';
import { rawTokenCSS, tokenCSS } from './token-values.js';
import type { StyleOverrideName } from '../metadata.js';

const rawCache = new Map<string, CSSResult>();
const sizedCache = new Map<string, CSSResult>();

/** Static, trusted token data only. Never pass user-authored strings to unsafeCSS. */
export function rawToken(name: string): CSSResult {
  let cached = rawCache.get(name);
  if (!cached) rawCache.set(name, cached = unsafeCSS(rawTokenCSS(name)));
  return cached;
}

/** Select a finite role, never multiply an inherited font or dimension recursively. */
export function token(name: string): CSSResult {
  let cached = sizedCache.get(name);
  if (!cached) sizedCache.set(name, cached = unsafeCSS(tokenCSS(name)));
  return cached;
}

/** Leave optional properties unset so inherited consumer overrides remain effective. */
export function override(name: StyleOverrideName, fallback: CSSResult): CSSResult {
  return unsafeCSS(`var(${name}, ${fallback.cssText})`);
}
