import type {ElementDefinition} from '@en-reve/primitives/interactions/registration.js';
import {EnButtonGroup} from '../button-group.js';

/** Registration metadata only; importing this module does not define elements. */
export const buttonGroupDefinition = {
  tagName: 'en-button-group',
  elementClass: EnButtonGroup,
} as const satisfies ElementDefinition;
