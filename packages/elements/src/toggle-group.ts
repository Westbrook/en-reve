import { html, nothing, type PropertyValues } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { descriptionTemplate } from '@en-reve/primitives/templates/description.js';
import type { IconName } from './icon/template.js';
import { MultipleChoice, type ChoiceItem } from './internal/multiple-choice.js';

/** Toggle labels may include a decorative built-in icon alongside their text. */
export interface ToggleItem extends ChoiceItem { readonly icon?: IconName; }

/** Named persistent actions with single or multiple selection and roving focus.
 * @tagname en-toggle-group
 * @slot - Direct en-choice-option children for plain-text toggle options.
 * @csspart field - Group layout.
 * @csspart options - Named action group.
 * @csspart option-icon - Decorative icon host inside a toggle label.
 * @csspart option - Complete native toggle surface.
 * @fires {import('@en-reve/primitives/interactions/events.js').ChangeEvent<readonly string[]>} en-change - Tentative selected keys; cancelable.
 */
export class EnToggleGroup extends MultipleChoice {
    static override properties = {
        ...MultipleChoice.properties,
        multiple: { type: Boolean },
        orientation: { reflect: true },
        joined: { type: Boolean, reflect: true },
    };
    /** Allow selecting more than one toggle option at once. */
    declare public multiple: boolean;
    /** Axis for layout and arrow-key navigation. */
    declare orientation: 'horizontal' | 'vertical';
    /** Join adjacent surfaces with shared separators and only outer corners. */
    declare joined: boolean;
    /** Toggle options; icon adds a decorative glyph without changing the label. */
    declare items: readonly ToggleItem[];

    private activeValue = '';

    constructor() {
        super();
        this.multiple = false;
        this.orientation = 'horizontal';
        this.joined = false;
    }

    protected override willUpdate(changed: PropertyValues): void {
        super.willUpdate(changed);
        const visible = this.availableItems.filter(item => !item.disabled);
        if (!visible.some(item => item.value === this.activeValue)) {
            this.activeValue = visible[0]?.value ?? '';
        }
    }

    private keydown = (event: KeyboardEvent): void => {
        if (event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || this.effectiveDisabled) return;
        if (event.composedPath().includes(this.renderRoot.querySelector('#description')!)) return;
        const items = this.availableItems.filter(item => !item.disabled);
        const buttons = [...this.renderRoot.querySelectorAll<HTMLElement>('[data-choice]:not(:disabled)')];
        const focused = event.composedPath()[0] as HTMLElement;
        let index = items.findIndex(item => item.value === focused.dataset.choice);
        const rtl = this.ownerDocument.defaultView?.getComputedStyle(this).direction === 'rtl';
        const next = this.orientation === 'vertical' ? 'ArrowDown' : rtl ? 'ArrowLeft' : 'ArrowRight';
        const previous = this.orientation === 'vertical' ? 'ArrowUp' : rtl ? 'ArrowRight' : 'ArrowLeft';
        if (![next, previous, 'Home', 'End'].includes(event.key) || !items.length) return;
        event.preventDefault();
        index = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : (index + (event.key === next ? 1 : -1) + items.length) % items.length;
        this.activeValue = items[index].value;
        buttons.find(button => button.dataset.choice === this.activeValue)?.focus();
        this.requestUpdate();
    };

    private onChoicesFocusIn = (event: FocusEvent): void => {
        const button = (event.target as Element | null)?.closest<HTMLButtonElement>('button[data-choice]');
        if (button?.dataset.choice && this.activeValue !== button.dataset.choice) {
            this.activeValue = button.dataset.choice;
            this.requestUpdate();
        }
    };

    private onChoicesClick = (event: MouseEvent): void => {
        const button = (event.target as Element | null)?.closest<HTMLButtonElement>('button[data-choice]');
        if (button?.dataset.choice) this.toggle(button.dataset.choice);
    };

    protected renderChoiceLabel(item: ToggleItem) {
        return item.icon ? html`<en-icon part="option-icon" name=${item.icon}></en-icon><span>${item.label}</span>` : html`${item.label}`;
    }

    private option(item: ToggleItem, index: number) {
        const selected = this.value.includes(item.value);
        return html`<button id=${'choice-' + index} type="button" class="en-button" data-variant="secondary"
      part="option" data-choice=${item.value}
      aria-pressed=${String(selected)}
      aria-disabled=${this.readOnly ? 'true' : nothing} ?disabled=${this.effectiveDisabled || item.disabled}
      tabindex=${this.activeValue !== item.value ? -1 : 0}>${this.renderChoiceLabel(item)}</button>`;
    }

    protected override render() {
        const options = this.availableItems as readonly ToggleItem[];
        const message = this.showError || this.error ? this.validationMessage : '';
        return html`<div class="en-field" part="field" @keydown=${this.keydown}>
      <span class="en-label" id="heading">${this.label}</span>
      <div class="en-choice-layout">
        <div id="choices" class="en-choice-group" part="options"
          role="group" aria-describedby="description error" aria-invalid=${message ? 'true' : nothing} aria-labelledby="heading"
          @focusin=${this.onChoicesFocusIn} @click=${this.onChoicesClick}>
          ${repeat(options, item => item.value, (item, index) => this.option(item, index))}
        </div>
      </div>
      ${descriptionTemplate(this.description)}
      ${message ? html`<div class="en-error" id="error" role="status">${message}</div>` : nothing}
    </div>`;
    }
}

export type { ChoiceItem } from './internal/multiple-choice.js';
declare global {
    interface HTMLElementTagNameMap {
        'en-toggle-group': EnToggleGroup;
    }
}
