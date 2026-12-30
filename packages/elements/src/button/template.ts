import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';

export interface ButtonView {
  disabled: boolean;
  loading: boolean;
  popupRole: string | null;
  popupExpanded: string | null;
  ariaInvalid?: string | null;
  ariaDisabled?: string | null;
  ariaLabel?: string | null;
  tabIndex?: number;
  pressed?: string | null;
}

export const buttonTemplate = (view: ButtonView) => html`
  <button
    id="control"
    class="en-button"
    part="control"
    type="button"
    tabindex=${view.tabIndex ?? 0}
    ?disabled=${view.disabled || view.loading}
    aria-pressed=${ifDefined(view.pressed ?? undefined)}
    aria-busy=${view.loading ? 'true' : 'false'}
    aria-haspopup=${ifDefined(view.popupRole ?? undefined)}
    aria-expanded=${ifDefined(view.popupExpanded ?? undefined)}
    aria-disabled=${ifDefined(view.ariaDisabled ?? undefined)}
    aria-invalid=${ifDefined(view.ariaInvalid ?? undefined)}
    aria-label=${ifDefined(view.ariaLabel ?? undefined)}
  >
    ${view.loading ? html`<span class="en-spinner" part="indicator" aria-hidden="true"></span>` : null}
    <slot class="en-button__prefix" name="prefix"></slot>
    <span class="en-button__label" part="label"><slot name="label"><slot></slot></slot></span>
    <slot class="en-button__suffix" name="suffix"></slot>
  </button>
`;
