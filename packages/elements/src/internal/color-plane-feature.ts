import { createDefinitionPreparation, type DefinitionLoadOptions, type ElementDefinition } from '@en-reve/primitives/interactions/registration.js';

let available: ElementDefinition | undefined;

/** Shared immutable loader for the optional 2D color plane sub-tree; retains no host or registry. */
export const colorPlaneLoaders = Object.freeze({
  'en-color-plane': () => available
    ? Promise.resolve(available)
    : import('../definitions/color-plane.js').then(module => module.colorPlaneDefinition),
});

const preparation = createDefinitionPreparation(colorPlaneLoaders);

/** Share an eager consumer's definition without retaining a registry or element. */
export function availableColorPlane(definition: ElementDefinition): void {
  available = definition;
}

/** Lazily load the optional color plane definition graph once across all instances. */
export async function loadColorPlane(options: DefinitionLoadOptions = {}): Promise<readonly ElementDefinition[]> {
  if (available) return [available];
  return preparation.load(['en-color-plane'], options);
}
