import { html, nothing, type TemplateResult } from 'lit';

export interface ButtonGroupView {
  readonly label: string;
  readonly orientation: 'horizontal' | 'vertical';
  readonly joined: boolean;
  readonly justified: boolean;
  readonly nested: boolean;
}

/** Semantic group container; individual actions retain native focus and activation. */
export function buttonGroupTemplate(view: ButtonGroupView, onSlotChange: () => void): TemplateResult {
  return html`<div class="en-button-group" part="base" role="group"
    aria-label=${view.label || nothing}
    data-joined=${String(view.joined)}
    data-orientation=${view.orientation}
    data-justified=${view.justified ? 'true' : nothing}
    data-nested=${view.nested ? 'true' : nothing}><slot @slotchange=${onSlotChange}></slot></div>`;
}
