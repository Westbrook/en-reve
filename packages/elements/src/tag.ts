import { html, nothing } from 'lit';
import { EnElement } from './internal/en-element.js';
import { foundationStyles } from '@en-reve/styles/foundations.js';
import { buttonStyles } from '@en-reve/styles/buttons.js';
import { tagStyles } from '@en-reve/styles/patterns.js';
import { dispatchAction } from '@en-reve/primitives/interactions/events.js';
/** A removable label; the collection owner handles removal and subsequent focus.
 * @tagname en-tag
 * @slot - Noninteractive tag text.
 * @fires {CustomEvent<import('@en-reve/primitives/interactions/events.js').ActionDetail<'remove', {value:string}>>} en-action - Cancelable remove intent with the tag value. Does not remove itself.
 */
export class EnTag extends EnElement<{'en-action':CustomEvent<import('@en-reve/primitives/interactions/events.js').ActionDetail<'remove',{value:string}>>}> {
    static override properties = { value: {}, label: {}, removeLabel: { attribute: 'remove-label' }, removable: { type: Boolean }, disabled: { type: Boolean } };
    static override styles = [foundationStyles, buttonStyles, tagStyles];
    declare value: string;
    declare label: string;
    declare removeLabel: string;
    declare removable: boolean;
    declare disabled: boolean;
    constructor() { super(); this.value = ''; this.label = ''; this.removeLabel = 'Remove'; this.removable = false; this.disabled = false; }
    private onRemove = () => {
        if (!this.disabled)
            dispatchAction(this, { action: 'remove', data: { value: this.value } }, { cancelable: true });
    };
    protected override render() { return html `<span class="en-tag" part="base"><slot>${this.label}</slot>${this.removable ? html `<button type="button" class="en-button en-icon-button" data-variant="ghost" data-icon-only part="remove" aria-label=${this.removeLabel + ' ' + this.label} ?disabled=${this.disabled} @click=${this.onRemove}><en-icon name="close" size=${this.hasAttribute('size') ? 'inherit' : nothing} aria-hidden="true"></en-icon></button>` : null}</span>`; }
}
declare global {
    interface HTMLElementTagNameMap {
        'en-tag': EnTag;
    }
}
