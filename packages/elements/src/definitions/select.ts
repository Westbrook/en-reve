import type {ElementDefinition} from '@en-reve/primitives/interactions/registration.js';
import {EnSelect} from '../select.js';
import {choiceOptionDefinition} from './choice-option.js';

/** Registration metadata only; importing this module does not define elements. */
export const selectDefinition = {
  tagName: 'en-select',
  elementClass: EnSelect,
  dependencies: [choiceOptionDefinition],
} as const satisfies ElementDefinition;
