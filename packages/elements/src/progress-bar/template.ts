import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';

export interface ProgressBarView {
  value: number | undefined;
  max: number;
  label: string;
  showLabel?: boolean;
  showValue?: boolean;
  valueText?: string;
}

export const progressBarTemplate = (view: ProgressBarView) => {
  const showMeta = Boolean((view.showLabel && view.label) || view.showValue);
  const formattedValue = view.valueText
    || (view.value !== undefined ? `${Math.round((view.value / view.max) * 100)}%` : '');
  const progress = html`<progress
    id="control"
    class="en-progress"
    part="track"
    max=${view.max}
    value=${ifDefined(view.value)}
    aria-label=${ifDefined(view.showLabel && view.label ? undefined : view.label || undefined)}
    aria-labelledby=${ifDefined(view.showLabel && view.label ? 'label' : undefined)}
    aria-valuetext=${ifDefined(view.valueText || undefined)}
  ></progress>`;
  if (!showMeta) return progress;
  return html`<div class="en-progress-field" part="field">
    <div class="en-progress-meta" part="meta">
      ${view.showLabel && view.label
        ? html`<label id="label" class="en-progress-label" part="label" for="control">${view.label}</label>`
        : ''}
      ${view.showValue
        ? html`<output class="en-progress-output" part="output" for="control">${formattedValue}</output>`
        : ''}
    </div>
    ${progress}
  </div>`;
};
