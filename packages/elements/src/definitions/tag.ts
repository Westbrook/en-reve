import type {ElementDefinition} from '@en-reve/primitives/interactions/registration.js';
import {EnTag} from '../tag.js';
import {iconDefinition} from './icon.js';
export const tagDefinition = { tagName: 'en-tag', elementClass: EnTag, dependencies: [iconDefinition] } as const satisfies ElementDefinition;
