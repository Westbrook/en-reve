import { buttonStyles } from '@en-reve/styles/buttons.js';
import { html, nothing } from 'lit';
import { EditableFieldElement } from '../forms-private/editable-field.js';

/**
 * Native number editing plus keyboard-operable decrement/increment buttons.
 * Accepted value is a string, including the empty string; bounds and stepping use native number semantics.
 * Label slots prefer consumer content and fall back to the corresponding label properties.
 * @cssprop --en-number-step-pressed-scale - number-step held-state refinement; geometry is bounded and reduced motion wins.
 * @cssprop --en-number-step-pressed-offset - number-step held-state refinement; geometry is bounded and reduced motion wins.
 * @cssprop --en-number-step-press-duration - number-step held-state refinement; geometry is bounded and reduced motion wins.
 * @cssprop --en-number-step-release-duration - number-step held-state refinement; geometry is bounded and reduced motion wins.
 * @cssprop --en-number-step-pressed-shadow - number-step held-state refinement; geometry is bounded and reduced motion wins.
 * @cssprop --en-number-step-pressed-background - number-step held-state refinement; geometry is bounded and reduced motion wins.
 * @tagname en-number-field
 * @cssprop --en-input-bottom-border-color - Optional resting bottom-border color for the compound number-field frame; invalid, disabled and forced colors take precedence.
 * @cssprop --en-input-hover-bottom-border-color - Optional hover bottom-border color for the compound number-field frame on hover-capable devices.
 * @slot label - Visible field label; falls back to label.
 * @slot description - Supporting text; falls back to the description attribute/property.
 * @slot decrement-label - Accessible decrement action name; falls back to decrement-label.
 * @slot increment-label - Accessible increment action name; falls back to increment-label.
 * @csspart field - Field layout.
 * @csspart label - Visible label.
 * @csspart control - Native number input.
 * @csspart control-invalid - Native control while associated application or reported constraint feedback is visible.
 * @csspart focus-frame - Noninteractive field frame supporting the supplemental focus accent.
 * @csspart stepper - Group containing input and step buttons.
 * @csspart stepper-invalid - Group perimeter while associated application or reported constraint feedback is visible.
 * @csspart decrement - Decrease button.
 * @csspart increment - Increase button.
 * @csspart description - Supporting text.
 * @csspart error - Validation feedback.
 * @cssprop --en-input-border-color - Optional theme presentation; see the customization registry for state, fallback and reachability.
 * @cssprop --en-input-border-width - Optional theme presentation; see the customization registry for state, fallback and reachability.
 * @cssprop --en-input-hover-border-color - Optional theme presentation; see the customization registry for state, fallback and reachability.
 * @cssprop --en-input-invalid-border-color - Optional theme presentation; see the customization registry for state, fallback and reachability.
 * @cssprop --en-input-invalid-border-width - Optional theme presentation; see the customization registry for state, fallback and reachability.
 * @cssprop --en-input-radius - Optional theme presentation; see the customization registry for state, fallback and reachability.
 * @cssprop --en-control-background - Control background.
 * @cssprop --en-input-background - Field fill falling back to the shared control background.
 * @cssprop --en-input-color - Field text falling back to the shared control color.
 * @cssprop --en-control-radius - Control corner radius.
 * @cssprop --en-field-gap - Gap between label, control and supporting text.
 * @cssprop --en-input-inline-padding - Text-editor inline padding; takes precedence over shared control-inline-padding.
 * @cssprop --en-control-min-size - Minimum control block size.
 * @cssprop --en-input-focus-width - Width of the immediate input-family focus contour.
 * @cssprop --en-input-focus-color - Color of the immediate input-family focus contour.
 * @cssprop --en-input-focus-offset - Offset of the immediate input-family focus contour.
 * @cssprop --en-input-focus-halo-width - Width of the supplemental input-family focus halo.
 * @cssprop --en-input-focus-halo-color - Color of the supplemental input-family focus halo.
 * @cssprop --en-input-focus-accent-width - Thickness of the optional bottom focus accent on the field frame.
 * @cssprop --en-input-focus-accent-color - Color of the optional bottom focus accent on the field frame.
 * @cssprop --en-duration-focus-enter - Entry duration for supplemental focus decoration; the focus contour appears immediately.
 * @cssprop --en-duration-focus-exit - Exit duration for supplemental focus decoration.
 * @cssprop --en-ease-focus-enter - Entry easing for supplemental focus decoration.
 * @cssprop --en-ease-focus-exit - Exit easing for supplemental focus decoration.
 * @fires {import('../events.js').DraftInputEvent} en-input - Current native editing draft and composition state.
 * @fires {import('../events.js').FieldChangeEvent} en-change - Cancelable accepted-value change; provisional value and form data are available during dispatch.
 */
export class EnNumberField extends EditableFieldElement {
  static properties = {
    ...EditableFieldElement.properties,
    min: { type: Number },
    max: { type: Number },
    step: { type: Number },
    decrementLabel: { type: String, attribute: 'decrement-label' },
    incrementLabel: { type: String, attribute: 'increment-label' },
  };
  static override styles = [buttonStyles, ...EditableFieldElement.styles];
  declare min: number | undefined;
  declare max: number | undefined;
  declare step: number;
  declare decrementLabel: string;
  declare incrementLabel: string;

  constructor() {
    super();
    this.min = undefined;
    this.max = undefined;
    this.step = 1;
    this.decrementLabel = 'Decrease value';
    this.incrementLabel = 'Increase value';
  }

  private stepValue(direction: -1 | 1): void {
    const control = this.controlNode as HTMLInputElement | null;
    if (!control || this.isDisabled || this.readOnly || this.model.isComposing.get()) return;
    // Compute the native step without changing the live draft before a cancelable action is accepted.
    const candidate = control.cloneNode() as HTMLInputElement;
    candidate.value = control.value;
    if (direction < 0) candidate.stepDown();
    else candidate.stepUp();
    this.requestValue(candidate.value, direction < 0 ? 'decrement' : 'increment');
  }

  private readonly onDecrement = (): void => this.stepValue(-1);
  private readonly onIncrement = (): void => this.stepValue(1);

  /** The compound stepper is already the complete paint frame; avoid a second wrapper. */
  protected override renderControlFrame() { return this.renderControl(); }

  protected renderControl() {
    const draft = this.model.draft.get();
    const numeric = draft === '' ? undefined : Number(draft);
    const decrementDisabled = this.isDisabled || this.readOnly || (numeric !== undefined && this.min !== undefined && numeric <= this.min);
    const incrementDisabled = this.isDisabled || this.readOnly || (numeric !== undefined && this.max !== undefined && numeric >= this.max);
    return html`<div class="en-input-group en-number-group en-field-focus-frame" part=${this.visibleError ? 'stepper focus-frame stepper-invalid' : 'stepper focus-frame'} ?data-invalid=${Boolean(this.visibleError)}>
      <button class="en-button en-button--quiet en-icon-button en-number-step en-number-decrement" part="decrement" type="button"
        ?disabled=${decrementDisabled} @click=${this.onDecrement}><span class="en-sr-only"><slot name="decrement-label">${this.decrementLabel}</slot></span><span aria-hidden="true">−</span></button>
      <input id="control" class="en-input en-number-input" part=${this.visibleError ? 'control control-invalid' : 'control'} type="number" name=${this.name}
        value=${this.defaultControlValue} min=${this.min ?? nothing} max=${this.max ?? nothing} step=${this.step}
        placeholder=${this.placeholder || nothing} autocomplete=${this.autocomplete || nothing}
        inputmode=${this.inputMode || nothing} ?disabled=${this.isDisabled} ?readonly=${this.readOnly} ?required=${this.required}
        aria-describedby=${this.describedBy} aria-invalid=${this.controlAriaInvalid}>
      <button class="en-button en-button--quiet en-icon-button en-number-step en-number-increment" part="increment" type="button"
        ?disabled=${incrementDisabled} @click=${this.onIncrement}><span class="en-sr-only"><slot name="increment-label">${this.incrementLabel}</slot></span><span aria-hidden="true">+</span></button>
    </div>`;
  }
}

declare global { interface HTMLElementTagNameMap { 'en-number-field': EnNumberField; } }
