import { SelectionChildrenController } from '@en-reve/primitives/interactions/selection-children.js';
import type { PropertyValues } from 'lit';
import { EnElement } from './en-element.js';
import { DefaultState } from '../forms-private/default-state.js';
import { FormController } from '@en-reve/primitives/interactions/form-controller.js';
import { dispatchChange } from '@en-reve/primitives/interactions/events.js';
import { foundationStyles, blockHostStyles } from '@en-reve/styles/foundations.js';
import { buttonStyles } from '@en-reve/styles/buttons.js';
import { textInputControlStyles, choiceControlStyles, choiceFormStyles } from '@en-reve/styles/controls.js';
import { selectionStyles } from '@en-reve/styles/selection.js';
import { patternStyles } from '@en-reve/styles/patterns.js';

export interface ChoiceItem {
    readonly value: string;
    readonly label: string;
    readonly description?: string;
    readonly disabled?: boolean;
    readonly hidden?: boolean;
}

export function selectionValues(value: unknown): string[] {
    return Array.isArray(value) ? [...new Set(value.filter((v): v is string => typeof v === 'string'))] : [];
}

function parse(value: string | null): string[] {
    try {
        return selectionValues(JSON.parse(value ?? '[]'));
    } catch {
        return [];
    }
}

/** Private shared form owner for multi-choice controls; subclasses own their own templates, parts and interaction models.
 * @slot description - Supporting content; replaces the description attribute/property fallback.
 * @csspart description - Group supporting content.
 */
export abstract class MultipleChoice extends EnElement<{'en-change': import('@en-reve/primitives/interactions/events.js').ChangeEvent<readonly string[]>}> {
    static override properties = {
        items: { attribute: false },
        value: { attribute: false, noAccessor: true },
        defaultValue: { attribute: 'value', noAccessor: true, converter: { fromAttribute: parse } },
        name: {},
        label: {},
        description: {},
        error: {},
        validationText: { attribute: 'validation-text' },
        disabled: { type: Boolean, reflect: true },
        readOnly: { type: Boolean, attribute: 'readonly', reflect: true },
        required: { type: Boolean },
        allowEmpty: { type: Boolean, attribute: 'allow-empty' },
    };
    static formAssociated = true;
    static override styles = [foundationStyles, blockHostStyles, buttonStyles, textInputControlStyles, choiceControlStyles, choiceFormStyles, selectionStyles, patternStyles];

    declare items: readonly ChoiceItem[];
    declare name: string;
    declare label: string;
    declare description: string;
    declare error: string;
    declare validationText: string;
    declare disabled: boolean;
    declare readOnly: boolean;
    declare required: boolean;
    declare allowEmpty: boolean;

    protected multiple: boolean;
    protected get projectsChoiceChildren(): boolean { return false; }
    protected readonly childOptions = new SelectionChildrenController(this, this.projectsChoiceChildren ? 'checkbox' : 'choice');
    protected get choiceItems(): readonly ChoiceItem[] { return this.childOptions.view.active ? this.childOptions.view.items : this.items; }

    protected selected: string[] = [];
    protected recoverChoiceFocus = false;
    protected revision = 0;
    protected fieldsetDisabled = false;
    protected showError = false;

    protected readonly defaults = new DefaultState<string[]>(this, 'value', parse, JSON.stringify, value => { this.value = value; });
    protected readonly internals = typeof this.attachInternals === 'function' ? this.attachInternals() : undefined;
    protected readonly formAdapter = this.internals ? new FormController(this, {
        internals: this.internals,
        syncOnUpdate: false,
        value: () => {
            if (!this.name) return null;
            const data = new FormData();
            for (const value of this.value) data.append(this.name, value);
            return data;
        },
        state: () => JSON.stringify(this.value),
        disabled: () => this.effectiveDisabled,
        onReset: () => { this.showError = false; this.onFormReset(); this.defaults.reset(); },
        onRestore: state => { if (typeof state === 'string') this.value = parse(state); },
        validate: () => ({ flags: this.validationMessage ? { customError: true } : {}, message: this.validationMessage, anchor: this.focusControl ?? undefined }),
    }) : undefined;

    constructor() {
        super();
        this.items = [];
        this.name = '';
        this.label = '';
        this.description = '';
        this.error = '';
        this.validationText = 'Choose an option.';
        this.disabled = false;
        this.readOnly = false;
        this.required = false;
        this.multiple = true;
        this.allowEmpty = true;
    }

    protected onFormReset(): void {}

    /** Ordered unique keys. Values are copied; mutate by assigning a new array. */
    get value(): readonly string[] { return [...this.selected]; }
    set value(value: readonly string[]) {
        const previous = this.selected;
        this.selected = selectionValues(value);
        this.revision++;
        this.defaults.markDirty();
        this.formAdapter?.sync();
        this.requestUpdate('value', previous);
    }

    /** JSON value attribute supplies the reset default; live values never reflect. */
    get defaultValue(): readonly string[] { return this.defaults.value; }
    set defaultValue(value: readonly string[]) { this.defaults.value = selectionValues(value); }

    override attributeChangedCallback(name: string, old: string | null, value: string | null): void {
        if (name === 'value') {
            this.defaults.attributeChanged();
            return;
        }
        super.attributeChangedCallback(name, old, value);
    }

    protected get effectiveDisabled(): boolean { return this.disabled || this.fieldsetDisabled; }
    protected get availableItems(): readonly ChoiceItem[] {
        return this.choiceItems.filter((item, index, items) => !item.hidden && !!item.value && items.findIndex(i => i.value === item.value) === index);
    }
    protected get focusControl(): HTMLElement | null {
        return this.renderRoot?.querySelector<HTMLElement>('input:not(:disabled),button:not(:disabled)') ?? null;
    }

    get form(): HTMLFormElement | null { return this.internals?.form ?? null; }
    get validity(): ValidityState | undefined { return this.internals?.validity; }
    get willValidate(): boolean { return this.internals?.willValidate ?? false; }
    get validationMessage(): string {
        if (this.error) return this.error;
        if (this.childOptions.current().error) return this.childOptions.current().error;
        const keys = this.choiceItems.map(item => item.value);
        if (new Set(keys).size !== keys.length || keys.some(key => !key)) return 'Choice values must be unique and nonempty.';
        if (!this.multiple && this.value.length > 1) return 'Choose at most one option.';
        if (this.required && !this.value.length) return this.validationText;
        if (this.value.some(value => !this.choiceItems.some(item => item.value === value))) return 'A selected option is unavailable.';
        return '';
    }

    checkValidity(): boolean { this.formAdapter?.sync(); return this.internals?.checkValidity?.() ?? !this.validationMessage; }
    reportValidity(): boolean { this.showError = true; this.requestUpdate(); this.formAdapter?.sync(); return this.internals?.reportValidity?.() ?? !this.validationMessage; }
    formDisabledCallback(disabled: boolean): void { this.fieldsetDisabled = disabled; this.formAdapter?.formDisabled(disabled); }
    formResetCallback(): void { this.formAdapter?.formReset(); }
    formStateRestoreCallback(state: string | File | FormData, mode: 'restore' | 'autocomplete'): void { this.formAdapter?.formStateRestore(state, mode); }
    override focus(options?: FocusOptions): void { this.focusControl?.focus(options); }

    protected toggle(value: string, reason = 'select'): void {
        const item = this.choiceItems.find(item => item.value === value);
        const removingMissing = reason === 'remove' && !item && this.value.includes(value);
        if (this.effectiveDisabled || this.readOnly || (!removingMissing && (!item || item.disabled || item.hidden))) return;
        const previous = Object.freeze(this.value);
        const proposed = Object.freeze(previous.includes(value) ? previous.filter(v => v !== value) : this.multiple ? [...previous, value] : [value]);
        if (!proposed.length && !this.allowEmpty) return;
        this.defaults.markDirty();
        const stage = (next: readonly string[]) => { this.selected = [...next]; this.formAdapter?.sync(); this.requestUpdate(); };
        dispatchChange(this, {
            previous,
            proposed,
            reason,
            getRevision: () => this.revision,
            stage,
            rollback: stage,
            canCommit: () => this.isConnected && !this.effectiveDisabled && !this.readOnly && (removingMissing || (this.childOptions.current().active ? this.childOptions.current().items : this.items).some(i => i.value === value && !i.disabled && !i.hidden)),
            commit: () => {
                if (reason === 'remove') this.updateComplete.then(() => this.focus());
            },
        });
    }

    protected override willUpdate(_changed: PropertyValues): void {
        const focused = this.shadowRoot?.activeElement as HTMLElement | null;
        this.recoverChoiceFocus = !!focused?.dataset.choice && !this.availableItems.some(i => i.value === focused.dataset.choice && !i.disabled);
    }

    protected override updated(_changed: PropertyValues): void {
        this.formAdapter?.sync();
        if (this.recoverChoiceFocus) {
            this.recoverChoiceFocus = false;
            this.focus();
        }
    }
}
