import type { ReactiveController, ReactiveControllerHost } from 'lit';
import {
  createDefinitionPreparation,
  registerDefinitions,
  type DefinitionLoadOptions,
  type ElementDefinition,
} from '@en-reve/primitives/interactions/registration.js';
import { createElementScope, type ElementScope } from '../element-scope.js';
import { elementScopeCapabilities } from './registry-scope.js';
import type { DefinitionLoaders } from '../lazy-loader.js';

export type ScopedSubtreeState = 'dormant' | 'loading' | 'ready' | 'error' | 'canceled';

export interface ScopedSubtreeOptions {
  /** Lazy module loaders keyed by custom element tag name. */
  readonly loaders: DefinitionLoaders;
  /** Tag names required before this subtree can upgrade. */
  readonly tags: readonly string[];
  /** Returns the container (element or shadow root) whose descendants should be upgraded. */
  readonly target: () => Element | ShadowRoot | null;
  /**
   * Prefer a dedicated native scoped CustomElementRegistry when available so lazy
   * child definitions do not pollute window.customElements or trigger outside upgrades.
   * Defaults to true.
   */
  readonly preferScoped?: boolean;
  /** Optional explicit registry override (for example the host's own creation registry). */
  readonly fallbackRegistry?: () => CustomElementRegistry | null | undefined;
  /** Optional readiness hook awaited after definitions are registered and upgraded. */
  readonly onReady?: (root: Element | ShadowRoot, signal: AbortSignal) => void | Promise<void>;
}

export interface ScopedSubtreeActivateOptions extends DefinitionLoadOptions {
  readonly signal?: AbortSignal;
}

/**
 * Reusable controller that leverages native Scoped Custom Element Registries to
 * lazily load and lazily upgrade custom elements inside a host element's sub-tree.
 *
 * - Before activation: zero lazy modules are imported and dormant/scoped descendants
 *   remain un-upgraded (no constructors, Lit renders, or stylesheet adoption).
 * - On activation: loads definitions once (shared across instances), registers them
 *   into a dedicated scoped CustomElementRegistry when supported (or the host's
 *   owning registry as fallback), and initializes/upgrades the target sub-tree in place.
 */
export class ScopedSubtreeController implements ReactiveController {
  readonly #host: HTMLElement & ReactiveControllerHost;
  readonly #options: ScopedSubtreeOptions;
  readonly #preparation;
  readonly #tags: readonly string[];
  #scope?: ElementScope;
  #state: ScopedSubtreeState = 'dormant';
  #error: unknown;
  #pending?: { abort: AbortController; promise: Promise<void> };
  #upgraded = false;
  #registrationError: unknown;

  constructor(host: HTMLElement & ReactiveControllerHost, options: ScopedSubtreeOptions) {
    this.#host = host;
    this.#options = options;
    this.#tags = Object.freeze([...options.tags]);
    this.#preparation = createDefinitionPreparation(options.loaders);
    host.addController(this);
  }

  get state(): ScopedSubtreeState { return this.#state; }
  get error(): unknown { return this.#error; }
  get ready(): boolean { return this.#state === 'ready'; }
  get scope(): ElementScope | undefined { return this.#scope; }

  /**
   * Ensure a dedicated scoped ElementScope exists for this host's document when
   * native scoped registries are supported; returns undefined in SSR or global-only browsers.
   */
  ensureScope(): ElementScope | undefined {
    const doc = this.#host.ownerDocument;
    if (!doc?.defaultView?.customElements) return undefined;
    if (this.#scope && this.#scope.document === doc) return this.#scope;
    const preferScoped = this.#options.preferScoped !== false;
    if (preferScoped && elementScopeCapabilities(doc).native) {
      this.#scope = createElementScope({ document: doc, registry: 'auto' });
      return this.#scope;
    }
    const fallback = this.#options.fallbackRegistry?.() ?? doc.defaultView.customElements;
    if (!fallback) return undefined;
    this.#scope = createElementScope({ document: doc, registry: fallback });
    return this.#scope;
  }

  /**
   * Create a lightweight shadow host owned by this subtree's scoped registry (when
   * native scoped registries are supported), keeping descendants un-upgraded until activate().
   */
  attachScopedRoot(container: HTMLElement): ShadowRoot {
    if (container.shadowRoot) return container.shadowRoot;
    const scope = this.ensureScope();
    if (scope?.mode === 'scoped') {
      return scope.attachShadow(container, { mode: 'open' });
    }
    return container.attachShadow({ mode: 'open' });
  }

  /** Pre-fetch and evaluate lazy modules without registering or upgrading any elements. */
  async prepare(options: DefinitionLoadOptions = {}): Promise<readonly ElementDefinition[]> {
    return this.#preparation.load(this.#tags, options);
  }

  /** Lazily load definitions, register into the scoped registry, and upgrade the target sub-tree. */
  activate(options: ScopedSubtreeActivateOptions = {}): Promise<void> {
    if (this.#state === 'ready') return Promise.resolve();
    if (this.#pending) return this.#pending.promise;
    if (this.#registrationError) return Promise.reject(this.#registrationError);

    const doc = this.#host.ownerDocument;
    const Abort = doc?.defaultView?.AbortController ?? globalThis.AbortController;
    const abort = new Abort();
    if (options.signal) {
      if (options.signal.aborted) {
        abort.abort();
        return Promise.reject(new DOMException('Scoped subtree activation canceled', 'AbortError'));
      }
      options.signal.addEventListener('abort', () => abort.abort(), { once: true });
    }

    const wait = <T>(work: Promise<T>): Promise<T> => new Promise((resolve, reject) => {
      const onAbort = () => reject(new DOMException('Scoped subtree activation canceled', 'AbortError'));
      if (abort.signal.aborted) { onAbort(); return; }
      abort.signal.addEventListener('abort', onAbort, { once: true });
      work.then(resolve, reject).finally(() => abort.signal.removeEventListener('abort', onAbort));
    });

    this.#state = 'loading';
    this.#error = undefined;
    this.#host.requestUpdate();

    const pending = { abort, promise: undefined as unknown as Promise<void> };
    this.#pending = pending;

    pending.promise = (async () => {
      try {
        const retry = options.retry ?? (this.#error !== undefined);
        const definitions = await wait(this.#preparation.load(this.#tags, { retry }));
        if (abort.signal.aborted || !this.#host.isConnected || this.#host.ownerDocument !== doc) {
          throw new DOMException('Scoped subtree activation canceled', 'AbortError');
        }
        const scope = this.ensureScope();
        const registry = scope?.registry ?? this.#options.fallbackRegistry?.() ?? doc.defaultView?.customElements;
        if (!registry) throw new Error('No CustomElementRegistry available for scoped subtree activation.');

        try {
          registerDefinitions(registry, definitions);
        } catch (cause) {
          this.#registrationError = cause;
          throw cause;
        }

        const root = this.#options.target();
        if (root && !this.#upgraded) {
          const association = 'customElementRegistry' in root ? (root as Element & { customElementRegistry?: CustomElementRegistry | null }).customElementRegistry : undefined;
          if (scope?.mode === 'scoped' && association === null) {
            scope.initialize(root);
          } else if (typeof registry.upgrade === 'function') {
            registry.upgrade(root);
          }
          this.#upgraded = true;
        }

        if (root && this.#options.onReady) {
          await wait(Promise.resolve(this.#options.onReady(root, abort.signal)));
        }

        if (abort.signal.aborted || !this.#host.isConnected) {
          throw new DOMException('Scoped subtree activation canceled', 'AbortError');
        }
        this.#state = 'ready';
        this.#error = undefined;
        this.#host.requestUpdate();
      } catch (cause) {
        if (this.#pending === pending) {
          this.#error = cause;
          this.#state = abort.signal.aborted || !this.#host.isConnected ? 'canceled' : 'error';
          this.#host.requestUpdate();
        }
        throw cause;
      } finally {
        if (this.#pending === pending) this.#pending = undefined;
      }
    })();

    return pending.promise;
  }

  cancel(): void {
    if (!this.#pending) return;
    const pending = this.#pending;
    this.#pending = undefined;
    this.#state = 'canceled';
    pending.abort.abort();
  }

  hostDisconnected(): void {
    this.cancel();
  }
}
