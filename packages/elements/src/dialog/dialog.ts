import type { OverlayEventMap } from './types.js';
import { setNativeSurfaceOpen } from '../internal/native-surface.js';
import { EnElement } from '../internal/en-element.js';
import { declareElementKind } from '../internal/element-kind.js';
import type { PropertyDeclarations, PropertyValues } from 'lit';
import { dispatchChange } from '@en-reve/primitives/interactions/events.js';
import type { ChangeOutcome } from '@en-reve/primitives/interactions/events.js';
import { foundationStyles, typographyStyles } from '@en-reve/styles/foundations.js';
import { overlayResponsiveQuery, dialogOverlayStyles } from '@en-reve/styles/overlays.js';
import { dialogTemplate, type DialogView } from './template.js';

import { ModalTriggerController } from './trigger-controller.js';
import { composedContains, focusedElement, restoreFocus } from './focus.js';
import { releaseModalScrollLock, retainModalScrollLock } from './scroll-lock.js';
import { warmFirstModal } from './modal-warmup.js';
import { registerDefinitions } from '@en-reve/primitives/interactions/registration.js';
import type { DialogClosedBy, OverlayReason } from './types.js';
export type { DialogClosedBy, OverlayReason } from './types.js';

/**
 * A modal dialog using native focus containment and background inertness.
 * Supply a meaningful `label`. Content remains in the host's theme tree.
 * Application property writes are authoritative and emit no change event.
 * Native form submission and essential instructions belong in the slotted content.
 *
 * @cssprop --en-dialog-enter-duration - Optional family presentation; see the customization registry.
 * @cssprop --en-dialog-enter-ease - Optional family presentation; see the customization registry.
 * @cssprop --en-dialog-exit-duration - Optional family presentation; see the customization registry.
 * @cssprop --en-dialog-exit-ease - Optional family presentation; see the customization registry.
 * @cssprop --en-duration-enter - Optional native surface entry paint duration (0–500ms).
 * @cssprop --en-duration-exit - Optional native surface exit paint duration (0–500ms); never delays state or focus.
 * @cssprop --en-ease-enter - Native surface entry easing.
 * @cssprop --en-ease-exit - Native surface exit easing.
 * @cssprop --en-motion-surface-offset - Optional modal travel, constrained to 0–8px.
 * @cssprop --en-motion-surface-scale - Optional modal scale, constrained to .95–1.
 * @tag en-dialog
 * @tagname en-dialog
 * @cssprop --en-overlay-focus-width - Immediate primary focus contour width.
 * @cssprop --en-overlay-focus-color - Immediate primary focus contour color.
 * @cssprop --en-overlay-focus-offset - Signed primary focus contour offset.
 * @cssprop --en-overlay-focus-halo-width - Supplemental outer focus halo width.
 * @cssprop --en-overlay-focus-halo-color - Supplemental focus halo color; alpha is supported.
 * @cssprop --en-duration-focus-enter - Supplemental halo and field-accent entry duration.
 * @cssprop --en-duration-focus-exit - Supplemental halo and field-accent exit duration.
 * @cssprop --en-ease-focus-enter - Supplemental focus entry timing function.
 * @cssprop --en-ease-focus-exit - Supplemental focus exit timing function.
 * @slot - Dialog body. Flow content and controls are supported.
 * @slot label - Noninteractive title phrasing; falls back to the label attribute.
 * @slot description - Short supporting summary; replaces the description attribute/property fallback.
 * @csspart description - Supporting summary; inherits text styles without adding an empty layout box.
 * @slot footer - Optional actions, in reading order after the body.
 * @csspart surface - The native dialog surface.
 * @csspart header - Visible heading and dismiss action.
 * @csspart heading - Visible dialog heading.
 * @csspart close - Native control of the internal icon-only en-button, forwarded through exportparts.
 * @csspart body - Content container.
 * @csspart footer - Footer container.
 * @fires {import('../dialog/types.js').OverlayChangeEvent} en-change - Cancelable tentative open state: {previous, proposed, reason}.
 * @cssprop --en-overlay-max-inline-size - Maximum surface inline size.
 * @cssprop --en-overlay-max-block-size - Maximum surface block size.
 * @cssprop --en-overlay-padding - Surface content spacing.
 * @cssprop --en-overlay-radius - Surface corner radius.
 * @cssprop --en-overlay-background - Surface background.
 * @cssprop --en-overlay-color - Surface foreground.
 * @cssprop --en-overlay-border-color - Surface border.
 */
export class EnDialog<Events extends { [K in keyof Events]: Event } = OverlayEventMap> extends EnElement<Events> {
  static override properties: PropertyDeclarations = {
    for: { type: String, reflect: true },
    kind: { reflect: true }, description: {}, initialFocus: { attribute: 'initial-focus' },
    open: { type: Boolean, reflect: true, noAccessor: true },
    label: { type: String , useDefault: true},
    closeLabel: { type: String, attribute: 'close-label' , useDefault: true},
    closedBy: { type: String, attribute: 'closedby', reflect: true, noAccessor: true },
    dismissible: { type: Boolean },
    backdropDismiss: { type: Boolean, attribute: 'backdrop-dismiss', noAccessor: true },
    presentation: { type: String, reflect: true },
    responsiveQuery: { type: String, attribute: 'responsive-query' },
  };

  static override styles = [foundationStyles, typographyStyles, dialogOverlayStyles];

  #open = false;
  #revision = 0;
  #openRevision = 0;
  #changeDepth = 0;
  #nativeOpen = false;
  #opener: HTMLElement | null = null;
  #nativeOpener: HTMLElement | null = null;
  #requestedOpener: { element: HTMLElement; revision: number } | null = null;
  #trigger = new ModalTriggerController(this, {
    id: () => this.for,
    open: () => this.#changeDepth ? this.#nativeOpen : this.open,
    activate: (trigger, valid) => {
      const proposed = this.triggerToggles ? !this.open : true;
      const outcome = this.requestOpen(proposed, 'trigger', valid);
      if (outcome === 'committed' && proposed && this.open && valid()) {
        this.#requestedOpener = { element: trigger, revision: this.#openRevision };
      }
    },
  });
  #backdropPointer: number | null = null;
  #nativeReason: OverlayReason = 'close-request';
  #closedBy: DialogClosedBy = 'closerequest';
  #responsiveMedia: MediaQueryList | null = null;
  #responsiveQuery = '';
  #compactPresentation = false;
  #loadingCloseControls = false;

  /** Open state, including a tentative value during en-change. Author writes are silent. */
  get open(): boolean { return this.#open; }
  set open(value: boolean) {
    const previous = this.#open;
    this.#requestedOpener = null;
    this.#open = Boolean(value);
    this.#revision++;
    this.#openRevision++;
    // An explicit author write can reopen a surface after an external native close.
    if (this.#open && !this.dialog?.open) this.#nativeOpen = false;
    this.requestUpdate('open', previous);
  }

  /** Literal ID of an external native button or en-button in the same Document or ShadowRoot. */
  declare for: string;
  /** Semantic role of the actual native surface. */
  declare kind: 'dialog' | 'alertdialog';
  /** Short confirmation description, associated with the native dialog. */
  declare description: string;
  /** ID of a focusable descendant to focus on opening; omit to use native autofocus. */
  declare initialFocus: string;
  /** Required, visible dialog title and accessible name. */
  declare label: string;
  /** Localized name for the native dismiss button. */
  declare closeLabel: string;
  /**
   * Native dismissal policy. `any` includes outside clicks; `none` retains explicit close actions.
   * @default "closerequest"
   */
  get closedBy(): DialogClosedBy { return this.#closedBy; }
  set closedBy(value: DialogClosedBy) {
    const previous = this.#closedBy;
    this.#closedBy = value === 'any' || value === 'none' ? value : 'closerequest';
    this.requestUpdate('closedBy', previous);
    this.requestUpdate('backdropDismiss', previous === 'any');
  }
  /** Legacy overall dismissal switch. False also hides the visible close action. */
  declare dismissible: boolean;
  /**
   * Legacy alias for closedBy='any'; setting false selects 'closerequest'.
   * @default false
   */
  get backdropDismiss(): boolean { return this.closedBy === 'any'; }
  set backdropDismiss(value: boolean) { this.closedBy = value ? 'any' : 'closerequest'; }
  /** Opt in to a bottom drawer at the responsive query; the same modal instance remains open. */
  declare presentation: 'dialog' | 'responsive';
  /** CSS media query for responsive presentation. Default derives from the layout dialog-collapse token. */
  declare responsiveQuery: string;

  constructor() {
    super();
    this.for = ''; this.kind = 'dialog'; this.description = ''; this.initialFocus = '';
    this.label = '';
    this.closeLabel = 'Close';
    this.dismissible = true;
    this.presentation = 'dialog';
    this.responsiveQuery = overlayResponsiveQuery;
  }

  /** Propose opening; en-change exposes tentative open state before native modality changes. */
  show(reason: OverlayReason = 'programmatic'): ChangeOutcome { return this.requestOpen(true, reason); }
  /** Propose closing; cancel en-change to keep the dialog open. */
  hide(reason: OverlayReason = 'programmatic'): ChangeOutcome { return this.requestOpen(false, reason); }

  protected requestOpen(proposed: boolean, reason: OverlayReason, canCommit?: () => boolean): ChangeOutcome {
    if (proposed === this.open) return 'unchanged';
    const previous = this.open;
    const previousNativeOpen = this.#nativeOpen;
    this.#changeDepth++;
    try {
      return dispatchChange(this, {
        previous, proposed, reason, canCommit,
        getRevision: () => this.#revision,
        stage: value => {
          this.#open = value;
          if (value && !this.dialog?.open) this.#nativeOpen = false;
        },
        rollback: value => {
          this.#open = value;
          this.#nativeOpen = previousNativeOpen;
          this.requestUpdate('open', proposed);
        },
        commit: () => { this.#requestedOpener = null; this.#openRevision++; this.requestUpdate('open', previous); },
      });
    } finally {
      this.#changeDepth--;
      // A listener can synchronously flush Lit or assign authoritative state.
      // Reconcile only after the outermost tentative transition has settled.
      if (!this.#changeDepth) this.requestUpdate('open', previous);
    }
  }

  /** The palette retains its existing programmatic trigger-toggle behavior. */
  protected get triggerToggles(): boolean { return false; }

  /** Ownership clock for action defaults: equal author writes and accepted transitions count. */
  protected get openRevision(): number { return this.#openRevision; }

  protected get surfaceClass(): string { return this.#compactPresentation ? 'en-drawer' : 'en-dialog'; }
  protected get placement(): string { return this.#compactPresentation ? 'bottom' : ''; }
  protected get dialog(): HTMLDialogElement | null { return this.renderRoot?.querySelector('dialog') ?? null; }
  protected get effectiveClosedBy(): DialogClosedBy { return this.dismissible ? this.closedBy : 'none'; }
  /** Isolated capability seam for testing engines without the native policy. */
  protected get supportsNativeClosedBy(): boolean {
    const prototype = this.ownerDocument?.defaultView?.HTMLDialogElement?.prototype;
    return prototype !== undefined && 'closedBy' in prototype;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    // Hydrate the server's wide presentation first. A client-only media value
    // staged before hydration would be cached without updating the server DOM.
    // updated() observes the initial query after those template parts exist.
    if (this.hasUpdated) this.observePresentation();
    // Reconnection does not replay a user request, but must restore accepted state.
    if (this.open || this.#nativeOpen) {
      this.updateComplete.then(() => { if (this.isConnected) this.syncDialog(); });
    }
    this.updateComplete.then(() => { if (this.isConnected) this.#scheduleIdleMount(); });
  }

  override disconnectedCallback(): void {
    this.#cancelIdleMount();
    this.#nativeOpen = false;
    if (this.dialog) {
      releaseModalScrollLock(this.dialog);
      this.dialog.close();
    }
    this.#opener = null;
    this.#nativeOpener = null;
    this.#requestedOpener = null;
    this.#backdropPointer = null;
    this.stopObservingPresentation();
    super.disconnectedCallback();
  }

  protected override willUpdate(_changes: PropertyValues): void {
    if (!this.hasUpdated && this.shadowRoot && !this.shadowRoot.firstChild && this.presentation === 'responsive') {
      this.observePresentation();
    }
  }

  protected override updated(_changes: PropertyValues): void {
    if (this.presentation === 'responsive' || this.#responsiveMedia || this.#compactPresentation) {
      this.observePresentation();
    }
    if (this.open || this.#nativeOpen) {
      this.syncDialog();
      if (this.dismissible && this.ownerDocument?.defaultView?.HTMLElement.prototype.isPrototypeOf(this)) {
        const registry = this.getRenderCreationRegistry();
        if (registry && (!registry.get('en-button') || !registry.get('en-icon'))) {
          void this.#activateCloseControls();
        }
      }
    }
  }

  async #activateCloseControls(): Promise<void> {
    if (this.#loadingCloseControls) return;
    this.#loadingCloseControls = true;
    try {
      const doc = this.ownerDocument;
      const definitions = await Promise.all([
        import('../definitions/button.js').then(module => module.buttonDefinition),
        import('../definitions/icon.js').then(module => module.iconDefinition),
      ]);
      const view = doc.defaultView;
      if (!this.isConnected || this.ownerDocument !== doc || !view?.HTMLElement.prototype.isPrototypeOf(this)) return;
      const registry = this.getRenderCreationRegistry() ?? view.customElements;
      if (!registry) return;
      registerDefinitions(registry, definitions);
      const dialog = this.renderRoot.querySelector('dialog');
      if (dialog && typeof registry.upgrade === 'function') registry.upgrade(dialog);
      this.requestUpdate();
    } catch {
      // Optional lazy close-control upgrade failures remain non-fatal.
    } finally {
      this.#loadingCloseControls = false;
    }
  }

  protected observePresentation(): void {
    if (this.presentation !== 'responsive') {
      if (this.#responsiveMedia) this.stopObservingPresentation();
      if (this.#compactPresentation) this.setCompactPresentation(false);
      return;
    }
    const view = this.ownerDocument?.defaultView;
    if (!this.isConnected || !view?.matchMedia) return;
    const query = this.responsiveQuery.trim() || overlayResponsiveQuery;
    if (this.#responsiveMedia && this.#responsiveQuery === query) return;
    this.stopObservingPresentation();
    this.#responsiveQuery = query;
    this.#responsiveMedia = view.matchMedia(query);
    this.#responsiveMedia.addEventListener('change', this.#presentationChanged);
    this.setCompactPresentation(this.#responsiveMedia.matches);
  }

  protected stopObservingPresentation(): void {
    this.#responsiveMedia?.removeEventListener('change', this.#presentationChanged);
    this.#responsiveMedia = null;
    this.#responsiveQuery = '';
  }

  protected setCompactPresentation(compact: boolean): void {
    const previous = this.#compactPresentation;
    if (previous === compact) return;
    this.#compactPresentation = compact;
    this.requestUpdate('compactPresentation', previous);
  }

  #presentationChanged = (event: MediaQueryListEvent): void => { this.setCompactPresentation(event.matches); };

  protected syncDialog(): void {
    if ((!this.open && !this.#nativeOpen) || !this.isConnected || this.#changeDepth) return;
    const dialog = this.dialog;
    if (!dialog) return;
    // The native close event is queued. Reconcile before a pending Lit update
    // could reopen a surface whose native close already completed.
    if (this.#nativeOpen && !dialog.open) {
      this.reconcileNativeClose();
      return;
    }
    if (this.open && !dialog.open) {
      const active = focusedElement(this.ownerDocument);
      this.#nativeOpener = active && 'focus' in active ? active as HTMLElement : null;
      const requested = this.#requestedOpener;
      this.#requestedOpener = null;
      this.#opener = requested?.revision === this.#openRevision && requested.element.isConnected
        ? requested.element : this.#nativeOpener;
      setNativeSurfaceOpen(dialog, true);
      retainModalScrollLock(dialog);
      try {
        dialog.showModal();
      } catch (error) {
        releaseModalScrollLock(dialog);
        setNativeSurfaceOpen(dialog, false);
        throw error;
      }
      let target: HTMLElement | null = null;
      if (this.initialFocus) {
        const escape = this.ownerDocument.defaultView?.CSS?.escape;
        target = escape
          ? this.querySelector<HTMLElement>(`[id="${escape(this.initialFocus)}"]`)
          : [...this.querySelectorAll<HTMLElement>('[id]')].find(el => el.id === this.initialFocus) ?? null;
      }
      if (target && !target.matches('[disabled], [hidden], [inert]') && !target.closest('[hidden], [inert]')) target.focus({ preventScroll: true });
      this.#nativeOpen = true;
    } else if (!this.open && dialog.open) {
      const active = focusedElement(this.ownerDocument);
      const shouldRestore = active === this || composedContains(dialog, active);
      this.#nativeOpen = false;
      dialog.close();
      releaseModalScrollLock(dialog);
      setNativeSurfaceOpen(dialog, false);
      if (shouldRestore) restoreFocus(this.#opener);
      this.#opener = null;
      this.#nativeOpener = null;
    }
  }

  #cancel = (event: Event): void => {
    // Native cancel is cancelable; prevent its default before proposing our state.
    event.preventDefault();
    const reason = this.#nativeReason;
    this.#nativeReason = 'close-request';
    if (this.effectiveClosedBy === 'none') return;
    if (reason === 'backdrop' && this.effectiveClosedBy !== 'any') return;
    this.hide(reason);
  };

  #close = (): void => {
    if (!this.isConnected || !this.#nativeOpen || this.dialog?.open) return;
    this.reconcileNativeClose();
  };

  private reconcileNativeClose(): void {
    // Native close has already removed modality and restored native focus. It is
    // a terminal notification, not a cancelable proposal that can be rolled back.
    // Use hide() to intercept closing, or cancel a method="dialog" form's submit.
    this.#nativeOpen = false;
    if (this.dialog) {
      releaseModalScrollLock(this.dialog);
      setNativeSurfaceOpen(this.dialog, false);
    }
    this.open = false;
    const active = focusedElement(this.ownerDocument);
    if (active === this.#nativeOpener || active === this.ownerDocument.body || active === this.dialog) {
      restoreFocus(this.#opener);
    }
    this.#opener = null;
    this.#nativeOpener = null;
  }

  #isBackdrop(event: PointerEvent): boolean {
    const dialog = this.dialog;
    if (!dialog || event.target !== dialog) return false;
    const bounds = dialog.getBoundingClientRect();
    return event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
  }

  #pointerDown = (event: PointerEvent): void => {
    const outside = this.#isBackdrop(event);
    this.#backdropPointer = outside && event.isPrimary && event.button === 0 ? event.pointerId : null;
    this.#nativeReason = outside ? 'backdrop' : 'close-request';
  };
  #pointerUp = (event: PointerEvent): void => {
    const dismiss = this.#backdropPointer === event.pointerId && this.#isBackdrop(event);
    this.#backdropPointer = null;
    this.#nativeReason = dismiss ? 'backdrop' : 'close-request';
    if (dismiss && this.effectiveClosedBy === 'any' && !this.supportsNativeClosedBy) this.hide('backdrop');
    queueMicrotask(() => { this.#nativeReason = 'close-request'; });
  };
  #pointerCancel = (): void => { this.#backdropPointer = null; this.#nativeReason = 'close-request'; };
  #keyDown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape' && !event.defaultPrevented) this.#nativeReason = 'escape';
  };

  #hasOpened = false;
  #idleMount = 0;
  /** Mount deferred modal chrome while the page is idle, keeping first open cheap. */
  #scheduleIdleMount(): void {
    const view = this.ownerDocument?.defaultView;
    if (this.#hasOpened || this.#idleMount || !view?.requestIdleCallback) return;
    this.#idleMount = view.requestIdleCallback(() => {
      this.#idleMount = 0;
      if (!this.isConnected || this.#hasOpened) return;
      this.#hasOpened = true;
      this.requestUpdate();
      this.updateComplete.then(() => {
        if (!this.isConnected || this.open) return;
        this.#idleMount = view.requestIdleCallback(() => {
          this.#idleMount = 0;
          if (this.isConnected && !this.open) warmFirstModal(this.ownerDocument);
        });
      });
    }, { timeout: 2000 });
  }
  #cancelIdleMount(): void {
    if (this.#idleMount) this.ownerDocument?.defaultView?.cancelIdleCallback?.(this.#idleMount);
    this.#idleMount = 0;
  }
  #dismiss = (): void => { this.hide('close-button'); };

  /** Native lifecycle bindings for specialized modal content without a nested dialog. */
  protected get dialogView(): DialogView {
    if (this.open) this.#hasOpened = true;
    return {
      kind: this.kind === 'alertdialog' ? 'alertdialog' : 'dialog', description: this.description,
      surfaceClass: this.surfaceClass, placement: this.#compactPresentation ? 'bottom' : this.placement, label: this.label,
      closeLabel: this.closeLabel, dismissible: this.dismissible, mounted: this.#hasOpened,
      closedBy: this.supportsNativeClosedBy ? this.effectiveClosedBy : 'closerequest',
      cancel: this.#cancel, close: this.#close, dismiss: this.#dismiss,
      pointerDown: this.#pointerDown, pointerUp: this.#pointerUp, pointerCancel: this.#pointerCancel,
      keyDown: this.#keyDown,
    };
  }

  protected override render() { return dialogTemplate(this.dialogView); }
}

declareElementKind(EnDialog, 'overlay');
declare global { interface HTMLElementTagNameMap { 'en-dialog': EnDialog; } }
