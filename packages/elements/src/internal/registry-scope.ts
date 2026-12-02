/** Qualified creation path, cached per browser realm. No browser globals are read at import time. */
export interface ElementScopeCapabilities {
  readonly native: boolean;
  readonly importMode: 'options' | 'document' | 'global';
  readonly dormant: boolean;
}
const capabilities = new WeakMap<Window, ElementScopeCapabilities>();
const creationScopes = new WeakMap<Document, WeakMap<CustomElementRegistry, Document>>();
const dormantScopes = new WeakMap<Document, Document>();

/** @internal Validate and return the owning browser window for a document. */
export function scopeContext(document: Document) {
  const view = document.defaultView;
  if (!view?.customElements) throw new Error('Element scopes require a document with a browser window. Supply the owning browser document explicitly.');
  return view;
}

function dormantImport(document: Document, node: Node): DocumentFragment {
  // Lit imports inert template fragments. Serialization preserves template markers;
  // this is deliberately not a general clone API for live/property-bearing nodes.
  if (node.nodeType !== 11) throw new Error('Dormant creation accepts only inert template fragments.');
  const template = document.createElement('template');
  template.content.append(node.cloneNode(true));
  const container = document.createElement('div', {customElementRegistry: null});
  container.innerHTML = template.innerHTML;
  const fragment = document.createDocumentFragment();
  fragment.append(...container.childNodes);
  return fragment;
}

/** Probe behavior, including ignored dictionary members, without registering global test tags. */
export function elementScopeCapabilities(document: Document): ElementScopeCapabilities {
  const view = scopeContext(document);
  const cached = capabilities.get(view);
  if (cached) return cached;
  let result: ElementScopeCapabilities = {native: false, importMode: 'global', dormant: false};
  try {
    const registry = new (view as Window & typeof globalThis).CustomElementRegistry();
    const host = document.createElement('div', {customElementRegistry: registry});
    const shadow = host.attachShadow({mode: 'open', customElementRegistry: registry});
    const tag = 'en-registry-capability';
    const Base = (view as Window & typeof globalThis).HTMLElement;
    class Probe extends Base {}
    if (host.customElementRegistry !== registry || shadow.customElementRegistry !== registry) throw new Error('Registry association unavailable');
    host.innerHTML = `<${tag}></${tag}>`;
    registry.define(tag, Probe);
    registry.upgrade(host);
    if (!(host.firstElementChild instanceof Probe)) throw new Error('Scoped upgrade unavailable');
    const template = document.createElement('template');
    template.innerHTML = `<${tag}></${tag}>`;
    let importMode: 'options' | 'document' = 'options';
    try {
      const deep = document.importNode(template.content, {customElementRegistry: registry, selfOnly: false});
      const shallow = document.importNode(template.content, {customElementRegistry: registry, selfOnly: true});
      if (!(deep.firstElementChild instanceof Probe) || shallow.childNodes.length) throw new Error('Import options ignored');
    } catch {
      const scope = document.implementation.createHTMLDocument();
      registry.initialize(scope);
      if (!(scope.importNode(template.content, true).firstElementChild instanceof Probe)) throw new Error('Scoped import unavailable');
      importMode = 'document';
    }
    let dormant = false;
    try {
      const fragment = dormantImport(document, template.content);
      const child = fragment.firstElementChild!;
      const root = document.createElement('div', {customElementRegistry: null});
      root.append(fragment);
      dormant = root.customElementRegistry === null && child.customElementRegistry === null && !(child instanceof Probe);
      registry.initialize(root);
      registry.upgrade(root);
      dormant &&= root.customElementRegistry === registry && child instanceof Probe;
    } catch { /* Eager scoping can work without the optional dormant parser. */ }
    result = {native: true, importMode, dormant};
  } catch { /* Automatic callers select the owner's global registry before construction. */ }
  result = Object.freeze(result);
  capabilities.set(view, result);
  return result;
}

/** @internal Lit's Document-shaped import bridge; never patches the owning document. */
export function registryCreationScope(document: Document, registry: CustomElementRegistry | null): Document {
  const view = scopeContext(document);
  if (registry === view.customElements) return document; // Preserve the boolean importNode overload.
  const capability = elementScopeCapabilities(document);
  if (!capability.native) throw new Error('Scoped element construction is unavailable in this document.');
  if (registry === null) {
    if (!capability.dormant) throw new Error('Dormant template construction is unavailable; initialize the root before rendering.');
    let scope = dormantScopes.get(document);
    if (!scope) {
      scope = document.implementation.createHTMLDocument();
      scope.importNode = ((node: Node, deep = false) => {
        if (!deep) throw new Error('Dormant template imports must be deep.');
        return dormantImport(document, node);
      }) as Document['importNode'];
      dormantScopes.set(document, scope);
    }
    return scope;
  }
  let byRegistry = creationScopes.get(document);
  if (!byRegistry) {byRegistry = new WeakMap(); creationScopes.set(document, byRegistry);}
  let scope = byRegistry.get(registry);
  if (!scope) {
    scope = document.implementation.createHTMLDocument();
    if (capability.importMode === 'options') {
      scope.importNode = (<T extends Node>(node: T, deep = false): T => document.importNode(node, {customElementRegistry: registry, selfOnly: !deep})) as Document['importNode'];
    } else {
      registry.initialize(scope);
    }
    byRegistry.set(registry, scope);
  }
  return scope;
}
