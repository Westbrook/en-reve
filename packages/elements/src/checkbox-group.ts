import { html, nothing, type PropertyValues } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { descriptionTemplate } from '@en-reve/primitives/templates/description.js';
import { SELECTION_SLOT_PREFIX } from '@en-reve/primitives/interactions/selection-children.js';
import { MultipleChoice, type ChoiceItem } from './internal/multiple-choice.js';

/** Aggregate native checkbox choices, repeated form entries and reset defaults.
 * @tagname en-checkbox-group
 * @csspart field - Group layout.
 * @csspart options - Named checkbox group.
 * @csspart option - Checkbox label or whole-card choice.
 * @csspart option-content - Visual option content, including projected rich children.
 * @slot - Direct en-choice-option children with noninteractive rich labels and descriptions.
 * @fires {import('@en-reve/primitives/interactions/events.js').ChangeEvent<readonly string[]>} en-change - Tentative selected keys; cancelable.
 */
export class EnCheckboxGroup extends MultipleChoice {
    static override properties = {
        ...MultipleChoice.properties,
        cards: { type: Boolean, reflect: true },
        orientation: { reflect: true },
    };
    /** Render each checkbox choice as a whole-card surface. */
    declare cards: boolean;
    /** Axis along which checkbox options are arranged. */
    declare orientation: 'horizontal' | 'vertical';

    protected override get projectsChoiceChildren(): boolean { return true; }

    constructor() {
        super();
        this.cards = false;
        this.orientation = 'horizontal';
    }

    protected override willUpdate(changed: PropertyValues): void {
        if (!this.hasUpdated && this.shadowRoot) {
            const controls = [...this.shadowRoot.querySelectorAll<HTMLInputElement>('input[type="checkbox"][data-choice]')];
            if (!this.defaults.isDirty && controls.some(input => input.checked !== input.defaultChecked)) {
                this.selected = controls.filter(input => input.checked).map(input => input.dataset.choice!);
                this.defaults.markDirty();
            }
        }
        super.willUpdate(changed);
    }

    protected override updated(changed: PropertyValues): void {
        for (const input of this.renderRoot.querySelectorAll<HTMLInputElement>('input[type="checkbox"][data-choice]')) {
            input.checked = this.value.includes(input.dataset.choice!);
        }
        super.updated(changed);
    }

    private onChoicesClick = (event: MouseEvent): void => {
        const target = event.target as Element | null;
        if (this.readOnly && target?.closest('input[data-choice]')) event.preventDefault();
    };

    private onChoicesChange = (event: Event): void => {
        const input = event.target as HTMLInputElement;
        const choice = input.dataset?.choice;
        if (choice === undefined) return;
        this.toggle(choice);
        input.checked = this.value.includes(choice);
    };

    private option(item: ChoiceItem) {
        const selected = this.value.includes(item.value);
        const projected = this.childOptions.view.active ? this.childOptions.view.items.find(child => child.value === item.value) : undefined;
        return html`<label class=${this.cards ? 'en-choice en-choice-card' : 'en-choice'} part="option">
      <input class="en-checkbox" data-choice=${item.value} aria-label=${item.label} aria-description=${item.description || nothing} type="checkbox" ?checked=${selected} ?disabled=${this.effectiveDisabled || item.disabled}
        aria-readonly=${String(this.readOnly)}>
      <span aria-hidden="true" part="option-content">${projected ? html`<slot name=${SELECTION_SLOT_PREFIX + projected.key}></slot>` : html`${item.label}${item.description ? html`<small>${item.description}</small>` : nothing}`}</span></label>`;
    }

    protected override render() {
        const message = this.showError || this.error ? this.validationMessage : '';
        return html`<div class="en-field" part="field">
      <span class="en-label" id="heading">${this.label}</span>
      <div class="en-choice-layout">
        <div id="choices" class="en-choice-group" part="options"
          role="group" aria-describedby="description error" aria-invalid=${message ? 'true' : nothing} aria-labelledby="heading"
          @click=${this.onChoicesClick} @change=${this.onChoicesChange}>
          ${repeat(this.availableItems, item => item.value, item => this.option(item))}
        </div>
      </div>
      ${descriptionTemplate(this.description)}
      ${message ? html`<div class="en-error" id="error" role="status">${message}</div>` : nothing}
    </div>`;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'en-checkbox-group': EnCheckboxGroup;
    }
}
