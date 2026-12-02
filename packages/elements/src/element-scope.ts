import {registerDefinitions, type ElementDefinition} from '@en-reve/primitives/interactions/registration.js';
import {registryInitialized} from './internal/child-upgrades.js';
import {elementScopeCapabilities, registryCreationScope, scopeContext, type ElementScopeCapabilities} from './internal/registry-scope.js';

export {elementScopeCapabilities, registryCreationScope, type ElementScopeCapabilities};

export interface ElementScopeOptions {
  /** The browser document that owns the new tree; required for SSR-safe imports and multiple realms. */
  readonly document: Document;
  /** Auto prefers a fresh native registry; global explicitly retains global consumption. */
  readonly registry?: 'auto' | 'global' | CustomElementRegistry;
}

export interface ElementScope {
  readonly document: Document;
  readonly registry: CustomElementRegistry;
  readonly mode: 'scoped' | 'global';
  /** Pass as Lit render's creationScope option; does not change the render container's association. */
  readonly creationScope: Document;
  register(definitions: readonly ElementDefinition[]): void;
  createElement<K extends keyof HTMLElementTagNameMap>(tag: K): HTMLElementTagNameMap[K];
  createElement(tag: string): HTMLElement;
  attachShadow(host: Element, options?: ShadowRootInit): ShadowRoot;
  /** Associates only null nodes, never rebinds global nodes or enters nested shadow roots. */
  initialize(root: Element | ShadowRoot): void;
  get(tag: string): CustomElementConstructor | undefined;
  whenDefined(tag: string): Promise<CustomElementConstructor>;
  upgrade(root: Node): void;
}

/** Own an eagerly registered ordinary subtree or shadow tree. Importing this module defines no elements. */
export function createElementScope({document, registry: requested = 'auto'}: ElementScopeOptions): ElementScope {
  const view = scopeContext(document);
  const capability = requested === 'global' ? undefined : elementScopeCapabilities(document);
  const registry = requested === 'global' ? view.customElements
    : requested === 'auto' ? capability!.native ? new (view as Window & typeof globalThis).CustomElementRegistry() : view.customElements
    : requested;
  const scoped = registry !== view.customElements;
  if (scoped) {
    if (!capability?.native) throw new Error('The explicitly requested registry cannot be used in this document.');
    // Also diagnoses foreign-realm registries before creating consumer content.
    if (document.createElement('div', {customElementRegistry: registry}).customElementRegistry !== registry) throw new Error('The requested registry association was not honored.');
  }
  const creationScope = registryCreationScope(document, registry);
  return Object.freeze({
    document, registry, mode: scoped ? 'scoped' as const : 'global' as const, creationScope,
    register: (definitions: readonly ElementDefinition[]) => registerDefinitions(registry, definitions),
    createElement: (tag: string) => scoped ? document.createElement(tag, {customElementRegistry: registry}) : document.createElement(tag),
    attachShadow(host: Element, options: ShadowRootInit = {mode: 'open'}) {
      if (host.ownerDocument !== document) throw new Error('The shadow host belongs to another document.');
      if ('customElementRegistry' in options && options.customElementRegistry !== registry) throw new Error('The requested shadow registry conflicts with this scope.');
      if (host.shadowRoot) {
        const actual = 'customElementRegistry' in host.shadowRoot ? host.shadowRoot.customElementRegistry : view.customElements;
        if (actual !== registry) throw new Error('The existing shadow root belongs to another registry; initialize a null root explicitly.');
        return host.shadowRoot;
      }
      return host.attachShadow(scoped ? {...options, customElementRegistry: registry} : options);
    },
    initialize(root: Element | ShadowRoot) {
      if (root.ownerDocument !== document) throw new Error('The root belongs to another document.');
      if (!('customElementRegistry' in root)) {
        if (!scoped) return;
        throw new Error('Registry initialization is unavailable.');
      }
      if (root.customElementRegistry !== null && root.customElementRegistry !== registry) throw new Error('Cannot rebind a root that already belongs to another registry.');
      if (typeof registry.initialize !== 'function') {
        if (root.customElementRegistry === registry) return;
        throw new Error('Registry initialization is unavailable.');
      }
      registry.initialize(root);
      // initialize() need not emit slotchange or mutate a child list. Wake owners
      // watching null-associated authored children, even before their definitions arrive.
      root.dispatchEvent(new (view as Window & typeof globalThis).Event(registryInitialized, {bubbles: true, composed: true}));
      if (!root.isConnected) document.dispatchEvent(new (view as Window & typeof globalThis).Event(registryInitialized));
    },
    get: (tag: string) => registry.get(tag),
    whenDefined: (tag: string) => registry.whenDefined(tag),
    upgrade: (root: Node) => registry.upgrade(root),
  });
}
