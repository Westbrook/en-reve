/**
 * Versioned cross-bundle capability protocol stored on element class prototypes.
 *
 * Allows En Reve elements and controllers to identify component families and
 * inherited capabilities without reading custom-element tag names from the DOM,
 * preserving full behavior under scoped `CustomElementRegistry` aliasing and
 * separately evaluated bundles.
 *
 * Pure module: no DOM-shim installation or browser-global access.
 */
const elementKindProtocol = Symbol.for('@en-reve/elements/kind/v1');

export type ElementKind =
  | 'accordion-item'
  | 'button'
  | 'button-group'
  | 'carousel'
  | 'carousel-slide'
  | 'context-menu'
  | 'menu'
  | 'menu-item'
  | 'navigation'
  | 'navigation-group'
  | 'overlay'
  | 'presence'
  | 'radio'
  | 'swatch'
  | 'tab'
  | 'tab-panel'
  | 'textarea'
  | 'toast'
  | 'toggle-button'
  | 'tree'
  | 'tree-item';

type KindMap = Record<string, true>;

/**
 * Declares a capability kind on a custom element class prototype, inheriting
 * any kinds declared on superclass prototypes without copying or coupling
 * consumers to subclass constructors.
 */
export function declareElementKind(ctor: { prototype: object }, kind: ElementKind): void {
  const proto = ctor.prototype as Record<symbol, unknown>;
  const existing = Object.prototype.hasOwnProperty.call(proto, elementKindProtocol)
    ? (proto[elementKindProtocol] as KindMap)
    : undefined;
  if (existing) {
    existing[kind] = true;
    return;
  }
  const inherited = proto[elementKindProtocol] as KindMap | undefined;
  const map: KindMap = Object.create(inherited ?? null);
  map[kind] = true;
  Object.defineProperty(proto, elementKindProtocol, {
    value: map,
    enumerable: false,
    configurable: false,
    writable: false,
  });
}

/**
 * Returns true when `value` (typically an upgraded DOM element) implements the
 * requested En Reve capability kind, directly or via prototype inheritance.
 */
export function hasElementKind(value: unknown, kind: ElementKind): boolean {
  if (!value || typeof value !== 'object') return false;
  const kinds = (value as Record<symbol, unknown>)[elementKindProtocol];
  return Boolean(kinds && typeof kinds === 'object' && (kinds as KindMap)[kind] === true);
}

/**
 * Walks ancestors in the same tree (mirroring `Element.prototype.closest()`)
 * and returns the nearest element carrying `kind`, without matching tag names.
 */
export function closestElementKind<T extends Element = Element>(
  start: Element | null | undefined,
  kind: ElementKind,
): T | null {
  let current: Element | null = start ?? null;
  while (current) {
    if (hasElementKind(current, kind)) return current as T;
    current = current.parentElement;
  }
  return null;
}

/** Returns true for native XHTML `<button>` elements (tag name is immutable). */
export function isNativeButton(value: unknown): value is HTMLButtonElement {
  return Boolean(
    value
    && typeof value === 'object'
    && (value as Element).namespaceURI === 'http://www.w3.org/1999/xhtml'
    && (value as Element).localName === 'button',
  );
}
