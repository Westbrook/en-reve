import { EnElement } from '../internal/en-element.js';
import { foundationStyles, inlineHostStyles } from '@en-reve/styles/foundations.js';
import { buttonStyles } from '@en-reve/styles/buttons.js';
import { spinnerStyles } from '@en-reve/styles/activity.js';
import { buttonTemplate } from './template.js';
import { registerFocusParticipant } from '../internal/focus-participant.js';
import { HostDescriptions } from '../internal/host-descriptions.js';
import { declareElementKind } from '../internal/element-kind.js';

/**
 * An action button with native keyboard and disabled behavior.
 * This initial button is type="button"; form submission belongs to its consumer.
 * @tagname en-button
 * @cssprop --en-button-press-duration - Optional theme presentation; see the customization registry for state, fallback and reachability.
 * @cssprop --en-button-pressed-offset - Optional theme presentation; see the customization registry for state, fallback and reachability.
 * @cssprop --en-button-popup-pressed-scale - Held popup-trigger scale; inherits ordinary button motion unless refined.
 * @cssprop --en-button-popup-pressed-offset - Held popup-trigger translation; inherits ordinary button motion unless refined.
 * @cssprop --en-button-pressed-scale - Optional theme presentation; see the customization registry for state, fallback and reachability.
 * @cssprop --en-button-pressed-shadow - Optional theme presentation; see the customization registry for state, fallback and reachability.
 * @cssprop --en-button-release-duration - Optional theme presentation; see the customization registry for state, fallback and reachability.
 * @cssprop --en-button-shadow - Optional theme presentation; see the customization registry for state, fallback and reachability.
 * @cssprop --en-button-focus-width - Immediate primary focus contour width.
 * @cssprop --en-button-focus-color - Immediate primary focus contour color.
 * @cssprop --en-button-focus-offset - Signed primary focus contour offset.
 * @cssprop --en-button-focus-halo-width - Supplemental outer focus halo width.
 * @cssprop --en-button-focus-halo-color - Supplemental focus halo color; alpha is supported.
 * @cssprop --en-duration-focus-enter - Supplemental halo and field-accent entry duration.
 * @cssprop --en-duration-focus-exit - Supplemental halo and field-accent exit duration.
 * @cssprop --en-ease-focus-enter - Supplemental focus entry timing function.
 * @cssprop --en-ease-focus-exit - Supplemental focus exit timing function.
 * @cssprop --en-button-background - Action surface fill.
 * @cssprop --en-button-color - Action label color.
 * @cssprop --en-button-rest-background - Enabled rest background refinement; precedes broad button paint across variants.
 * @cssprop --en-button-rest-color - Enabled rest color refinement; precedes broad button paint across variants.
 * @cssprop --en-button-hover-background - Enabled hover background refinement; precedes broad button paint across variants.
 * @cssprop --en-button-hover-color - Enabled hover color refinement; precedes broad button paint across variants.
 * @cssprop --en-button-pressed-background - Enabled pressed background refinement; precedes broad button paint across variants.
 * @cssprop --en-button-pressed-color - Enabled pressed color refinement; precedes broad button paint across variants.
 * @cssprop --en-button-border-color - Action border color.
 * @cssprop --en-button-radius - Action corner radius; falls back to shared control-radius.
 * @cssprop --en-control-radius - Shared corner radius when button-radius is unset.
 * @cssprop --en-control-min-size - Minimum control block size; also the inline floor in icon-only mode.
 * @cssprop --en-button-inline-padding - Text-button inline padding; takes precedence over shared control-inline-padding. Icon buttons retain their own geometry.
 * @cssprop --en-control-inline-padding - Shared horizontal control padding.
 * @slot - Default label content, used when no named label is supplied. Visually hidden in `icon-only` mode; place visual icons in `slot="prefix"` or `slot="suffix"`.
 * @slot label - Full accessible action label. Icon-only mode visually hides it (and default-slot text) without removing its name; no external `.sr-only` CSS is needed. Keep it present while loading.
 * @slot prefix - Decorative content before the label (required for the visible icon in `icon-only` mode when `suffix` is unused; pass `size="inherit"` on `<en-icon>` to match button sizes).
 * @slot suffix - Decorative content after the label (may hold the visible icon in `icon-only` mode when `prefix` is unused).
 * @attr {string} aria-pressed - Controlled persistent toggle semantics forwarded to the native button; does not enable automatic toggling.
 * @attr {string} aria-haspopup - Popup semantics forwarded to the native button.
 * @attr {string} aria-expanded - Expanded state forwarded to the native button.
 * @attr {string} aria-disabled - True prevents activation while retaining keyboard focusability; forwarded to the native button.
 * @attr {string} aria-invalid - Validation state forwarded to the native button, including SSR.
 * @attr {string} aria-label - Accessible label forwarded to the native button.
 * @attr {string} aria-describedby - IDs resolved in the host's tree and forwarded as element references.
 * @csspart control - The button surface.
 * @csspart label - The label container.
 * @csspart indicator - Decorative busy indicator, shown while loading.
 * @cssprop --en-button-inline-size - Inline size of the button outside an en-button-group (defaults to auto).
 */
export class EnButton<Events extends { [K in keyof Events]: Event } = {}> extends EnElement<Events> {
  static override shadowRootOptions = { ...EnElement.shadowRootOptions, referenceTarget: 'control' };
  static override properties: import('lit').PropertyDeclarations = {
    variant: { reflect: true },
    disabled: { type: Boolean, reflect: true },
    loading: { type: Boolean, reflect: true },
    iconOnly: { type: Boolean, attribute: 'icon-only', reflect: true },
    popupRole: { attribute: 'aria-haspopup' },
    pressedSemantics: { attribute: 'aria-pressed' },
    popupExpanded: { attribute: 'aria-expanded' },
    disabledSemantics: { attribute: 'aria-disabled' },
    invalidSemantics: { attribute: 'aria-invalid' },
    labelSemantics: { attribute: 'aria-label' },
    descriptionIds: { attribute: 'aria-describedby', hasChanged: () => true },
  };
  static override styles = [foundationStyles, inlineHostStyles, buttonStyles, spinnerStyles];

  /** Visual emphasis. */
  declare variant: 'primary' | 'secondary' | 'ghost' | 'danger';
  /** Prevents activation using native button semantics. */
  declare disabled: boolean;
  /** Marks the action busy and prevents repeated activation. */
  declare loading: boolean;
  /** Square icon action with a visually hidden label. Place the visible icon in `slot="prefix"` or `slot="suffix"` (the default slot is visually hidden).
   * @default false
   */
  declare iconOnly: boolean;
  private declare pressedSemantics: string | null;
  private declare popupRole: string | null;
  private declare popupExpanded: string | null;
  private declare disabledSemantics: string | null;
  private declare invalidSemantics: string | null;
  private declare labelSemantics: string | null;
  private declare descriptionIds: string | null;
  private tabStop = 0;
  private warnedDefaultIcon = false;
  private hydratedControl = false;
  private readonly descriptions = new HostDescriptions(this, () => this.renderRoot?.querySelector('button') ?? null);

  private static preventDisabledClick(this: EnButton, event: Event): void {
    if (this.getAttribute('aria-disabled') !== 'true') return;
    event.preventDefault();
    event.stopImmediatePropagation();
  }

  constructor() {
    super();
    this.variant = 'primary';
    this.disabled = false;
    this.loading = false;
    this.iconOnly = false;
    this.popupRole = null;
    this.pressedSemantics = null;
    this.popupExpanded = null;
    this.disabledSemantics = null;
    this.invalidSemantics = null;
    this.labelSemantics = null;
    this.addEventListener('click', EnButton.preventDisabledClick, { capture: true });
    this.descriptionIds = null;
    registerFocusParticipant(this, value => {
      if (this.tabStop === value) return;
      this.tabStop = value;
      const control = this.renderRoot?.querySelector<HTMLButtonElement>('button');
      if (control) control.tabIndex = value;
      this.requestUpdate();
    });
  }

  /** Moves focus to the native control. */
  override focus(options?: FocusOptions): void {
    this.renderRoot.querySelector<HTMLButtonElement>('button')?.focus(options);
  }

  /** Controlled pressed semantics; subclasses can own a persistent toggle value. */
  protected get buttonPressed(): string | null { return ['true', 'false', 'mixed'].includes(this.pressedSemantics ?? '') ? this.pressedSemantics : null; }

  protected override render() {
    return buttonTemplate({
      disabled: this.disabled,
      loading: this.loading,
      popupRole: this.popupRole,
      popupExpanded: this.popupExpanded,
      ariaDisabled: this.disabledSemantics,
      ariaInvalid: this.invalidSemantics,
      ariaLabel: this.labelSemantics,
      tabIndex: this.tabStop,
      pressed: this.buttonPressed,
    });
  }

  protected override updated(): void {
    if (!this.hydratedControl) {
      const control = this.renderRoot.querySelector<HTMLButtonElement>('button');
      if (!control) return;
      this.hydratedControl = true;
      // A containing component can change availability before this button hydrates.
      // Hydration claims current bindings while retaining the SSR native attribute.
      const disabled = this.disabled || this.loading;
      if (control.disabled !== disabled) control.disabled = disabled;
      // Composite tab-stop ownership can precede the native control's hydration.
      if (control.tabIndex !== this.tabStop) control.tabIndex = this.tabStop;
      // A menu can attach popup semantics before this button hydrates. Hydration
      // may treat that new property as committed while retaining the SSR attribute.
      // Reconcile the native control without replacing it or dispatching a change.
      for (const [attribute, value] of [['aria-pressed', this.buttonPressed], ['aria-haspopup', this.popupRole], ['aria-expanded', this.popupExpanded], ['aria-disabled', this.disabledSemantics], ['aria-invalid', this.invalidSemantics], ['aria-label', this.labelSemantics]] as const) {
        if (value === null) {
          if (control.hasAttribute(attribute)) control.removeAttribute(attribute);
        } else if (control.getAttribute(attribute) !== value) {
          control.setAttribute(attribute, value);
        }
      }
    }
    if (this.iconOnly && !this.warnedDefaultIcon) {
      const prefix = this.renderRoot.querySelector<HTMLSlotElement>('slot[name="prefix"]');
      const suffix = this.renderRoot.querySelector<HTMLSlotElement>('slot[name="suffix"]');
      const defaultSlot = this.renderRoot.querySelector<HTMLSlotElement>('slot:not([name])');
      const hasVisualSlot = Boolean(
        prefix?.assignedElements({ flatten: true }).length
        || suffix?.assignedElements({ flatten: true }).length,
      );
      if (!hasVisualSlot && defaultSlot?.assignedElements({ flatten: true }).some(el => {
        const tag = el.localName;
        return tag === 'en-icon' || tag === 'svg';
      })) {
        this.warnedDefaultIcon = true;
        console.warn('<en-button icon-only>: default slot content is visually hidden; move the icon to slot="prefix" or slot="suffix" (with size="inherit" on <en-icon> to match button sizes).', this);
      }
    }
  }
}

declareElementKind(EnButton, 'button');

declare global { interface HTMLElementTagNameMap { 'en-button': EnButton; } }
