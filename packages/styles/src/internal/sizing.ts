import { css, unsafeCSS, type CSSResult } from 'lit';
import { sizingRoleCSS } from '@en-reve/tokens/sizing.js';
import { rawToken } from './values.js';

const precomputedSizingRoles = sizingRoleCSS.map(({ role, variants }) => {
  const name = role.slice(5);
  return {
    needle: `var(--_en-sized-${name},`,
    declaration: `--_en-sized-${name}: calc(${rawToken(variants.small).cssText} * var(--_en-size-small, 0) + ${rawToken(variants.medium).cssText} * var(--_en-size-medium, 1) + ${rawToken(variants.large).cssText} * var(--_en-size-large, 0));`,
  };
});

/** Static family compilation: declare only private roles consumed by this fragment.
 * A universal role block repeated in every declarative shadow root is needlessly
 * expensive. Selection flags inherit only when requested; role values always
 * recompute at the local theme boundary. No application content is inspected.
 */
export function sizedStyles(styles: CSSResult): CSSResult {
  const text = styles.cssText;
  if (!text.includes('var(--_en-sized-')) return styles;
  const declarations: string[] = [];
  for (const entry of precomputedSizingRoles) {
    if (text.includes(entry.needle)) declarations.push(entry.declaration);
  }
  return declarations.length ? css`:host, .en-foundation { ${unsafeCSS(declarations.join('\n'))} } ${styles}` : styles;
}
