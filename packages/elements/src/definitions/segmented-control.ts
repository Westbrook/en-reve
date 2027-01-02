import type {ElementDefinition} from '@en-reve/primitives/interactions/registration.js';
import {EnSegmentedControl} from '../segmented-control.js';
import {choiceOptionDefinition} from './choice-option.js';

/** Registration metadata only; importing this module does not define elements. */
export const segmentedControlDefinition = {
  tagName: 'en-segmented-control',
  elementClass: EnSegmentedControl,
  dependencies: [choiceOptionDefinition],
} as const satisfies ElementDefinition;
