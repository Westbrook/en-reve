import { html, nothing, type TemplateResult } from 'lit';

export interface ButtonGroupView {
  readonly label: string;
  readonly nested: boolean;
}

/** Semantic group container; individual actions retain native focus and activation. */
export function buttonGroupTemplate(view: ButtonGroupView, onSlotChange: () => void): TemplateResult {
  return html`<div class="en-button-group" part="base" role="group"
    aria-label=${view.label || nothing}
    ?data-nested=${view.nested}><slot @slotchange=${onSlotChange}></slot></div>`;
}
