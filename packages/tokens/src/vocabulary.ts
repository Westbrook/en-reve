import { deepFreeze } from './value.js';

/** Controlled vocabulary registries inspired by Spectrum Design Data taxonomy. */
export const VOCABULARY_STATES = deepFreeze([
  'rest',
  'hover',
  'active',
  'pressed',
  'focus',
  'focus-visible',
  'selected',
  'checked',
  'indeterminate',
  'invalid',
  'disabled',
  'loading',
  'open',
  'closed',
  'enter',
  'exit',
  'info',
  'success',
  'warning',
  'danger',
] as const);

export const VOCABULARY_TOKEN_OBJECTS = deepFreeze([
  'canvas',
  'surface',
  'control',
  'container',
  'overlay',
  'dialog',
  'drawer',
  'sheet',
  'toast',
  'tooltip',
  'indicator',
  'track',
  'thumb',
  'border',
  'focus',
  'scrim',
  'tint',
] as const);

export const VOCABULARY_PROPERTY_TERMS = deepFreeze([
  'background',
  'color',
  'border-color',
  'border-width',
  'radius',
  'shadow',
  'inline-size',
  'block-size',
  'inline-padding',
  'block-padding',
  'padding',
  'gap',
  'offset',
  'scale',
  'blur',
  'opacity',
  'duration',
  'ease',
  'size',
  'weight',
  'line-height',
  'tracking',
  'family',
  'style',
] as const);

export interface VocabularyIssue {
  readonly tokenId: string;
  readonly code: 'unstructured-id' | 'unknown-prefix';
  readonly message: string;
}

const KNOWN_TOP_LEVEL_PREFIXES = new Set([
  'palette',
  'color',
  'rhythm',
  'space',
  'size',
  'radius',
  'border',
  'focus',
  'font',
  'duration',
  'ease',
  'motion',
  'shadow',
  'layout',
  'calendar',
  'component',
]);

/** Validates token IDs against En Reve's structured dot-delimited taxonomy. */
export function validateTokenVocabulary(tokenIds: readonly string[]): readonly VocabularyIssue[] {
  const issues: VocabularyIssue[] = [];
  for (const tokenId of tokenIds) {
    const segments = tokenId.split('.');
    if (segments.length < 2 || segments.some((s) => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s))) {
      issues.push({
        tokenId,
        code: 'unstructured-id',
        message: `Token ID "${tokenId}" should use lowercase dot-delimited kebab-case segments.`,
      });
      continue;
    }
    if (!KNOWN_TOP_LEVEL_PREFIXES.has(segments[0])) {
      issues.push({
        tokenId,
        code: 'unknown-prefix',
        message: `Token ID "${tokenId}" uses unrecognized top-level prefix "${segments[0]}".`,
      });
    }
  }
  return deepFreeze(issues);
}
