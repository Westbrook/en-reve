import { css, unsafeCSS, type CSSResult } from 'lit';
import { sizingRoleCSS } from '@en-reve/tokens/sizing.js';
import { rawToken } from './values.js';

const precomputedSizingRoles = sizingRoleCSS.map(({ role, variants }) => {
  const name = role.slice(5);
  return {
    needle: `var(--_en-sized-${name},`,
    reset: `--_en-sized-${name}: initial;`,
    small: `--_en-sized-${name}: ${rawToken(variants.small).cssText};`,
    large: `--_en-sized-${name}: ${rawToken(variants.large).cssText};`,
    inherit: `--_en-sized-${name}: calc(${rawToken(variants.small).cssText} * var(--_en-size-small, 0) + ${rawToken(variants.medium).cssText} * var(--_en-size-medium, 1) + ${rawToken(variants.large).cssText} * var(--_en-size-large, 0));`,
  };
});

/** Static family compilation: declare only private roles consumed by this fragment.
 * Default (:host / medium) resets inherited --_en-sized-* roles to initial so Blink
 * avoids evaluating calc() and allocating per-host variable maps on every default
 * element; explicit small/large bind directly to their size tokens and calc() runs
 * only when size="inherit" is explicitly requested.
 */
export function sizedStyles(styles: CSSResult): CSSResult {
  const text = styles.cssText;
  if (!text.includes('var(--_en-sized-')) return styles;
  const reset: string[] = [];
  const small: string[] = [];
  const large: string[] = [];
  const inherit: string[] = [];
  for (const entry of precomputedSizingRoles) {
    if (!text.includes(entry.needle)) continue;
    reset.push(entry.reset);
    small.push(entry.small);
    large.push(entry.large);
    inherit.push(entry.inherit);
  }
  if (!reset.length) return styles;
  return css`:host, .en-foundation { ${unsafeCSS(reset.join('\n'))} }
:host([size='small']), .en-foundation[data-size='small'] { ${unsafeCSS(small.join('\n'))} }
:host([size='large']), .en-foundation[data-size='large'] { ${unsafeCSS(large.join('\n'))} }
:host([size='inherit']), .en-foundation[data-size='inherit'] { ${unsafeCSS(inherit.join('\n'))} }
${styles}`;
}
