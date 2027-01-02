import { html, nothing, type PropertyValues } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { descriptionTemplate } from '@en-reve/primitives/templates/description.js';
import { createDraftModel } from '@en-reve/primitives/state/draft.js';
import { EditingController } from '@en-reve/primitives/interactions/editing-controller.js';
import { connectionDocument } from './internal/element-registry.js';
import { MultipleChoice, type ChoiceItem } from './internal/multiple-choice.js';

/** Searchable multi-value field. Query is independent from selected form values.
 * @tagname en-multiselect
 * @cssprop --en-input-bottom-border-color - Optional resting bottom-border color for the query input frame; invalid, disabled and forced colors take precedence.
 * @cssprop --en-input-hover-bottom-border-color - Optional hover bottom-border color for the query input frame on hover-capable devices.
 * @csspart field - Field layout.
 * @csspart label - Visible field label.
 * @csspart options - Multiselect listbox.
 * @csspart option - Selectable option surface.
 * @csspart tags - Selected values and independently named removal buttons.
 * @slot - Direct en-choice-option children for plain-text picker options.
 * @slot label - Visible field label; falls back to label.
 * @fires {import('@en-reve/primitives/interactions/events.js').ChangeEvent<readonly string[]>} en-change - Tentative selected keys; cancelable.
 */
export class EnMultiselect extends MultipleChoice {
    private readonly queryModel = createDraftModel('');
    private readonly editing = new EditingController(this, {
        model: this.queryModel,
        control: () => this.renderRoot?.querySelector<HTMLInputElement>('#query') ?? null,
        dispatchInput: false,
        onInput: () => {
            this.expanded = true;
            this.requestUpdate();
        },
        onCommit: (value, reason) => {
            if (reason === 'hydrate') {
                this.queryModel.setValue(value);
                this.requestUpdate();
            }
        },
    });
    private expanded = false;
    private activeValue = '';

    constructor() {
        super();
        this.addEventListener('focusout', this.handleHostFocusOut);
    }

    private get query(): string { return this.queryModel.draft.get(); }
    private get filteredItems(): readonly ChoiceItem[] {
        const query = this.query.toLocaleLowerCase();
        return this.availableItems.filter(item => item.label.toLocaleLowerCase().includes(query));
    }

    protected override get focusControl(): HTMLElement | null {
        return this.renderRoot?.querySelector<HTMLElement>('#query') ?? null;
    }

    protected override onFormReset(): void {
        this.queryModel.setValue('');
        this.editing.sync();
    }

    private handleHostFocusOut = (event: FocusEvent): void => {
        if (!event.relatedTarget || (!this.contains(event.relatedTarget as Node) && !this.shadowRoot?.contains(event.relatedTarget as Node))) {
            this.expanded = false;
            this.requestUpdate();
        }
    };

    private outsidePointer = (event: PointerEvent): void => {
        if (this.expanded && !event.composedPath().includes(this)) {
            this.expanded = false;
            this.requestUpdate();
        }
    };

    override connectedCallback(): void {
        super.connectedCallback();
        this.ownerDocument.addEventListener('pointerdown', this.outsidePointer, true);
    }

    override disconnectedCallback(): void {
        connectionDocument(this).removeEventListener('pointerdown', this.outsidePointer, true);
        super.disconnectedCallback();
    }

    protected override willUpdate(changed: PropertyValues): void {
        super.willUpdate(changed);
        if (this.effectiveDisabled || this.readOnly) this.expanded = false;
        const visible = this.filteredItems.filter(item => !item.disabled);
        if (!visible.some(item => item.value === this.activeValue)) {
            this.activeValue = visible[0]?.value ?? '';
        }
    }

    protected override updated(changed: PropertyValues): void {
        super.updated(changed);
        if (this.expanded) {
            const list = this.renderRoot.querySelector<HTMLElement>('#choices');
            const active = this.renderRoot.querySelector<HTMLElement>('[data-active]');
            if (list && active) {
                const box = list.getBoundingClientRect();
                const row = active.getBoundingClientRect();
                if (row.bottom > box.bottom) list.scrollTop += row.bottom - box.bottom;
                else if (row.top < box.top) list.scrollTop += row.top - box.top;
            }
        }
    }

    private keydown = (event: KeyboardEvent): void => {
        if (event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || this.effectiveDisabled) return;
        if (event.composedPath().includes(this.renderRoot.querySelector('#description')!)) return;
        const items = this.filteredItems.filter(item => !item.disabled);
        let index = items.findIndex(item => item.value === this.activeValue);
        if (event.key === 'Escape') {
            event.preventDefault();
            this.expanded = false;
            this.requestUpdate();
            return;
        }
        if (event.key === 'Enter') {
            event.preventDefault();
            if (!this.expanded) {
                this.expanded = true;
                this.requestUpdate();
            } else if (items[index]) {
                this.toggle(items[index].value);
            }
            return;
        }
        if (event.key === 'Backspace' && !this.query && this.value.length) {
            this.toggle(this.value.at(-1)!, 'remove');
            return;
        }
        if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key) || !items.length) return;
        if (!this.expanded && ['Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        index = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : (index + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
        this.activeValue = items[index].value;
        this.expanded = true;
        this.requestUpdate();
    };

    private onTagsClick = (event: MouseEvent): void => {
        const button = (event.target as Element | null)?.closest<HTMLButtonElement>('button[data-remove]');
        if (button?.dataset.remove) this.toggle(button.dataset.remove, 'remove');
    };

    private onQueryClick = (): void => {
        this.expanded = true;
        this.requestUpdate();
    };

    private onChoicesMouseDown = (event: MouseEvent): void => {
        if ((event.target as Element | null)?.closest('button[data-choice]')) event.preventDefault();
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

    private option(item: ChoiceItem, index: number) {
        const selected = this.value.includes(item.value);
        return html`<button id=${'choice-' + index} type="button" class="en-option" data-variant="secondary"
      part="option" data-choice=${item.value} ?data-active=${this.activeValue === item.value} role="option"
      aria-selected=${String(selected)}
      aria-disabled=${this.readOnly ? 'true' : nothing} ?disabled=${this.effectiveDisabled || item.disabled}
      tabindex="-1">${item.label}</button>`;
    }

    protected override render() {
        const options = this.filteredItems;
        const message = this.showError || this.error ? this.validationMessage : '';
        return html`<div class="en-field" part="field" @keydown=${this.keydown}>
      <label class="en-label" part="label" for="query"><slot name="label">${this.label}</slot></label>
      <div class="en-picker">
        <div class="en-tags" part="tags" @click=${this.onTagsClick}>${repeat(this.value, value => value, value => html`<span class="en-tag">${this.choiceItems.find(item => item.value === value)?.label ?? value}<button type="button" class="en-button en-icon-button" data-variant="ghost" data-remove=${value} aria-label=${'Remove ' + (this.choiceItems.find(item => item.value === value)?.label ?? value)} ?disabled=${this.effectiveDisabled || this.readOnly || this.choiceItems.find(item => item.value === value)?.disabled}>×</button></span>`)}</div>
        <input id="query" class="en-input" role="combobox" aria-autocomplete="list" aria-controls="choices" aria-expanded=${String(this.expanded)}
          aria-required=${String(this.required)} aria-invalid=${message ? 'true' : nothing} aria-describedby="description" aria-activedescendant=${this.expanded && options.some(i => i.value === this.activeValue) ? 'choice-' + options.findIndex(i => i.value === this.activeValue) : nothing}
          value="" ?disabled=${this.effectiveDisabled} ?readonly=${this.readOnly}
          @click=${this.onQueryClick}>
        <div id="choices" class="en-listbox en-picker-options" part="options"
          role="listbox" aria-describedby="description error" aria-invalid=${message ? 'true' : nothing} aria-label=${this.label}
          aria-multiselectable="true" ?hidden=${!this.expanded}
          @mousedown=${this.onChoicesMouseDown} @focusin=${this.onChoicesFocusIn} @click=${this.onChoicesClick}>
          ${repeat(options, item => item.value, (item, index) => this.option(item, index))}
        </div>
        ${this.expanded && !options.length ? html`<p role="status">No matching options</p>` : nothing}
      </div>
      ${descriptionTemplate(this.description)}
      ${message ? html`<div class="en-error" id="error" role="status">${message}</div>` : nothing}
    </div>`;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'en-multiselect': EnMultiselect;
    }
}
