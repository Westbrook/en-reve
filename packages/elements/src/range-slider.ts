import { css, html, nothing, type PropertyValues } from 'lit';
import { descriptionTemplate } from '@en-reve/primitives/templates/description.js';
import { createDraftModel } from '@en-reve/primitives/state/draft.js';
import { EditingController } from '@en-reve/primitives/interactions/editing-controller.js';
import { EnElement } from './internal/en-element.js';
import { DefaultState } from './forms-private/default-state.js';
import { FormController } from '@en-reve/primitives/interactions/form-controller.js';
import { dispatchChange, dispatchDraftInput } from '@en-reve/primitives/interactions/events.js';
import type { DraftInputEvent } from './events.js';
import { intervalLimits, normalizeInterval, moveInterval, type Interval } from '@en-reve/primitives/state/interval.js';
import { foundationStyles, blockHostStyles } from '@en-reve/styles/foundations.js';
import { textInputControlStyles, rangeControlStyles, fieldFormStyles } from '@en-reve/styles/controls.js';
function parse(value: string | null): Interval { try {
    const v = JSON.parse(value ?? '[0,100]');
    return Array.isArray(v) && v.length === 2 ? [Number(v[0]), Number(v[1])] : [0, 100];
}
catch {
    return [0, 100];
} }
/** One ordered interval with two stable, independently named slider thumbs.
 * Description and application error describe both thumbs and both exact-value inputs.
 * @cssprop --en-slider-track-size - Painted rail thickness; retains the separate interaction target.
 * @cssprop --en-slider-thumb-size - Painted thumb border-box size; independent of icon size and interaction target.
 * @cssprop --en-slider-track-radius - Track and selected-segment corner radius.
 * @cssprop --en-slider-track-background - Unselected rail paint.
 * @cssprop --en-slider-fill-background - Selected value or interval paint; native input fill is opt-in.
 * @cssprop --en-slider-track-shadow - Decorative inset rail boundary.
 * @cssprop --en-slider-disabled-track-shadow - Disabled decorative rail boundary.
 * @cssprop --en-slider-thumb-background - Rest thumb plate.
 * @cssprop --en-slider-thumb-border-width - Thumb border width inside its painted size.
 * @cssprop --en-slider-thumb-border-color - Rest thumb boundary.
 * @cssprop --en-slider-thumb-radius - Painted thumb corner radius.
 * @cssprop --en-slider-thumb-shadow - Decorative thumb elevation; independent of the keyboard focus contour.
 * @cssprop --en-slider-thumb-hover-shadow - Enabled hover decoration.
 * @cssprop --en-slider-thumb-focus-shadow - Keyboard-focus decoration; retains the primary contour.
 * @cssprop --en-slider-hover-thumb-background - Enabled hover thumb paint.
 * @cssprop --en-slider-pressed-thumb-background - Enabled held thumb paint.
 * @cssprop --en-slider-hover-fill-background - Enabled hover selected-segment paint.
 * @cssprop --en-slider-pressed-fill-background - Enabled held selected-segment paint.
 * @cssprop --en-slider-hover-pressed-thumb-background - Enabled hover-and-held thumb paint.
 * @cssprop --en-slider-hover-pressed-fill-background - Enabled hover-and-held selected-segment paint.
 * @cssprop --en-slider-hover-thumb-border-color - Enabled hover thumb boundary.
 * @cssprop --en-slider-pressed-thumb-border-color - Enabled held thumb boundary.
 * @cssprop --en-slider-disabled-track-background - Disabled rail paint.
 * @cssprop --en-slider-disabled-fill-background - Disabled selected-segment paint.
 * @cssprop --en-slider-disabled-thumb-background - Disabled thumb paint.
 * @cssprop --en-slider-disabled-thumb-border-color - Disabled thumb boundary.
 * @cssprop --en-slider-disabled-thumb-shadow - Disabled thumb decoration.
 * @cssprop --en-slider-disabled-fill-opacity - Disabled selected-segment visibility; zero reveals the unselected rail.
 * @cssprop --en-slider-disabled-opacity - Disabled opacity of the range input or interval track subtree.
 * @cssprop --en-slider-disabled-thumb-opacity - Additional disabled thumb opacity.
 * @cssprop --en-slider-paint-duration - Thumb paint transition duration; reduced motion removes transitions.
 * @tagname en-range-slider
 * @cssprop --en-input-bottom-border-color - Optional resting bottom-border color for the exact-value endpoint editor frames; invalid, disabled and forced colors take precedence.
 * @cssprop --en-input-hover-bottom-border-color - Optional hover bottom-border color for the exact-value endpoint editor frames on hover-capable devices.
 * @slot label - Visible group label; falls back to the label attribute/property.
 * @slot description - Supporting content; replaces the description attribute/property fallback.
 * @csspart label - Shared visible range label.
 * @csspart description - Supporting content for both endpoints.
 * @csspart track - Stationary coordinate track.
 * @csspart range - Decorative selected interval; never an interaction owner.
 * @csspart lower-thumb - Lower endpoint, always first in Tab order.
 * @csspart upper-thumb - Upper endpoint, always second in Tab order.
 * @csspart editors - Native exact-value alternatives.
 * @fires {import('./events.js').DraftInputEvent} en-input - Draft interval or endpoint input notification.
 * @fires {import('@en-reve/primitives/interactions/events.js').ChangeEvent<readonly [number, number]>} en-change - Tentative interval change; cancelable.
 */
export class EnRangeSlider extends EnElement<{'en-change': import('@en-reve/primitives/interactions/events.js').ChangeEvent<Interval>; 'en-input': DraftInputEvent}> {
    static formAssociated = true;
    static override properties = { value: { attribute: false, noAccessor: true }, defaultValue: { attribute: 'value', noAccessor: true, converter: { fromAttribute: parse } }, min: { type: Number }, max: { type: Number }, step: { type: Number }, minGap: { type: Number, attribute: 'min-gap' }, name: {}, label: {}, description: {}, lowerLabel: { attribute: 'lower-label' }, upperLabel: { attribute: 'upper-label' }, editable: { type: Boolean, reflect: true }, disabled: { type: Boolean, reflect: true }, readOnly: { type: Boolean, attribute: 'readonly' }, error: {} };
    static override styles = [foundationStyles, blockHostStyles, textInputControlStyles, rangeControlStyles, fieldFormStyles, css `
    .track { position:relative; isolation:isolate; margin-inline:1rem; block-size:2.75rem; touch-action:none; }
    /* rangeControlStyles recomputes the selected native-range role at this host. */
    .track { --_en-interval-track-size:var(--en-slider-track-size,var(--_en-source-slider-track-size,var(--_en-sized-size-range-track,var(--en-size-range-track-medium,var(--en-size-range-track,4px))))); }
    .track::before { content:''; position:absolute; inset-inline:0; inset-block-start:calc(50% - var(--_en-interval-track-size) / 2); block-size:var(--_en-interval-track-size); background:var(--en-slider-track-background,var(--_en-source-slider-track-background,var(--en-color-boundary))); border-radius:var(--en-slider-track-radius,var(--_en-source-slider-track-radius,var(--en-radius-pill))); box-shadow:var(--en-slider-track-shadow,var(--_en-source-slider-track-shadow,none)); }
    .fill { position:absolute; inset-block-start:calc(50% - var(--_en-interval-track-size) / 2); block-size:var(--_en-interval-track-size); background:var(--en-slider-fill-background,var(--_en-source-slider-fill-background,var(--en-color-action))); border-radius:var(--en-slider-track-radius,var(--_en-source-slider-track-radius,0px)); box-shadow:var(--en-slider-track-shadow,var(--_en-source-slider-track-shadow,none)); pointer-events:none; }
    .thumb { position:absolute; inset-block-start:50%; transform:translate(-50%,-50%); inline-size:2.75rem; block-size:2.75rem; padding:0; border:0; border-radius:50%; background:transparent; color:var(--en-color-action); cursor:grab; touch-action:none; }
    :host(:dir(rtl)) .thumb { transform:translate(50%,-50%); }
    .thumb::before { content:''; position:absolute; box-sizing:border-box; inset:calc((100% - var(--en-slider-thumb-size,var(--_en-source-slider-thumb-size,var(--en-size-icon))))/2); background:var(--en-slider-thumb-background,var(--_en-source-slider-thumb-background,var(--en-color-action))); border:var(--en-slider-thumb-border-width,var(--_en-source-slider-thumb-border-width,var(--en-border-width))) solid var(--en-slider-thumb-border-color,var(--_en-source-slider-thumb-border-color,currentColor)); border-radius:var(--en-slider-thumb-radius,var(--_en-source-slider-thumb-radius,50%)); box-shadow:var(--en-slider-thumb-shadow,var(--_en-source-slider-thumb-shadow,none)); transition:background-color var(--en-slider-paint-duration,var(--_en-source-slider-paint-duration,0ms)) var(--en-ease-standard),border-color var(--en-slider-paint-duration,var(--_en-source-slider-paint-duration,0ms)) var(--en-ease-standard),box-shadow var(--en-slider-paint-duration,var(--_en-source-slider-paint-duration,0ms)) var(--en-ease-standard); }
    @media(hover:hover) { .thumb:enabled:hover::before { box-shadow:var(--en-slider-thumb-hover-shadow,var(--_en-source-slider-thumb-hover-shadow,var(--en-slider-thumb-shadow,var(--_en-source-slider-thumb-shadow,none)))); } }
    .thumb:enabled:focus-visible::before { box-shadow:var(--en-slider-thumb-focus-shadow,var(--_en-source-slider-thumb-focus-shadow,var(--en-slider-thumb-shadow,var(--_en-source-slider-thumb-shadow,none)))); }
    .thumb:disabled::before { background:var(--en-slider-disabled-thumb-background,var(--_en-source-slider-disabled-thumb-background,var(--en-slider-thumb-background,var(--_en-source-slider-thumb-background,var(--en-color-action))))); border-color:var(--en-slider-disabled-thumb-border-color,var(--_en-source-slider-disabled-thumb-border-color,var(--en-slider-thumb-border-color,var(--_en-source-slider-thumb-border-color,currentColor)))); box-shadow:var(--en-slider-disabled-thumb-shadow,var(--_en-source-slider-disabled-thumb-shadow,var(--en-slider-thumb-shadow,var(--_en-source-slider-thumb-shadow,none)))); }
    :host(:is([disabled], :disabled)) .track::before { background:var(--en-slider-disabled-track-background,var(--_en-source-slider-disabled-track-background,var(--en-slider-track-background,var(--_en-source-slider-track-background,var(--en-color-boundary))))); }
    :host(:is([disabled], :disabled)) .track .fill { background:var(--en-slider-disabled-fill-background,var(--_en-source-slider-disabled-fill-background,var(--en-slider-fill-background,var(--_en-source-slider-fill-background,var(--en-color-action))))); }
    @media(hover:hover) {
      :host(:not([disabled]):not(:disabled)) .track:not([aria-disabled='true']):hover .fill { background:var(--en-slider-hover-fill-background,var(--_en-source-slider-hover-fill-background,var(--en-slider-fill-background,var(--_en-source-slider-fill-background,var(--en-color-action))))); }
      :host(:not([disabled]):not(:disabled)) .track:not([aria-disabled='true']):hover .thumb::before { background:var(--en-slider-hover-thumb-background,var(--_en-source-slider-hover-thumb-background,var(--en-slider-thumb-background,var(--_en-source-slider-thumb-background,var(--en-color-action))))); }
    }
    :host(:not([disabled]):not(:disabled)) .track:not([aria-disabled='true']):active .fill { background:var(--en-slider-pressed-fill-background,var(--_en-source-slider-pressed-fill-background,var(--en-slider-fill-background,var(--_en-source-slider-fill-background,var(--en-color-action))))); }
    :host(:not([disabled]):not(:disabled)) .track:not([aria-disabled='true']):active .thumb::before { background:var(--en-slider-pressed-thumb-background,var(--_en-source-slider-pressed-thumb-background,var(--en-slider-thumb-background,var(--_en-source-slider-thumb-background,var(--en-color-action))))); }
    @media(hover:hover) {
      :host(:not([disabled]):not(:disabled)) .track:not([aria-disabled='true']):hover .thumb::before { border-color:var(--en-slider-hover-thumb-border-color,var(--_en-source-slider-hover-thumb-border-color,var(--en-slider-thumb-border-color,var(--_en-source-slider-thumb-border-color,currentColor)))); }
      :host(:not([disabled]):not(:disabled)) .track:not([aria-disabled='true']):hover:active .thumb::before { background:var(--en-slider-hover-pressed-thumb-background,var(--_en-source-slider-hover-pressed-thumb-background,var(--en-slider-pressed-thumb-background,var(--_en-source-slider-pressed-thumb-background,var(--en-slider-thumb-background,var(--_en-source-slider-thumb-background,var(--en-color-action))))))); }
      :host(:not([disabled]):not(:disabled)) .track:not([aria-disabled='true']):hover:active .fill { background:var(--en-slider-hover-pressed-fill-background,var(--_en-source-slider-hover-pressed-fill-background,var(--en-slider-pressed-fill-background,var(--_en-source-slider-pressed-fill-background,var(--en-slider-fill-background,var(--_en-source-slider-fill-background,var(--en-color-action))))))); }
    }
    :host(:not([disabled]):not(:disabled)) .track:not([aria-disabled='true']):active .thumb::before { border-color:var(--en-slider-pressed-thumb-border-color,var(--_en-source-slider-pressed-thumb-border-color,var(--en-slider-thumb-border-color,var(--_en-source-slider-thumb-border-color,currentColor)))); }
    :host(:is([disabled], :disabled)) .track { opacity:var(--en-slider-disabled-opacity,var(--_en-source-slider-disabled-opacity,1)); }
    :host(:is([disabled], :disabled)) .track::before { box-shadow:var(--en-slider-disabled-track-shadow,var(--_en-source-slider-disabled-track-shadow,var(--en-slider-track-shadow,var(--_en-source-slider-track-shadow,none)))); }
    :host(:is([disabled], :disabled)) .track .fill { opacity:clamp(0,var(--en-slider-disabled-fill-opacity,var(--_en-source-slider-disabled-fill-opacity,1)),1); }
    /* The focused endpoint owns pointer hits where thumb targets overlap.
       Keep DOM/Tab order stable and contain the raised thumb within its track. */
    .thumb:focus { z-index:1; }
    .thumb:focus-visible { outline:var(--en-focus-width) solid var(--en-color-focus); outline-offset:var(--en-focus-offset); }
    .thumb:not(:disabled):active::before { scale:clamp(.9,var(--en-slider-thumb-pressed-scale,1),1.25); }
    .thumb:disabled { opacity:var(--en-slider-disabled-thumb-opacity,var(--_en-source-slider-disabled-thumb-opacity,.5)); cursor:default; }
    .editors { display:flex; flex-wrap:wrap; gap:var(--en-space-3); }
    .editors label { display:grid; gap:var(--en-space-1); min-inline-size:0; flex:1; }
    .editors input { inline-size:100%; min-inline-size:4rem; }
    @media(prefers-reduced-motion:reduce) { .thumb:active::before { scale:none; } .thumb::before { transition:none; } }
    @media(forced-colors:active) { :host(:not([disabled]):not(:disabled)) .track:not([aria-disabled='true']):active:active .thumb::before { background:Highlight; border-color:Highlight; } :host(:not([disabled]):not(:disabled)) .track:not([aria-disabled='true']):active:active .fill { background:var(--en-color-action); } .track::before, :host(:is([disabled], :disabled)) .track::before { background:CanvasText; box-shadow:none; } .thumb::before, .thumb:disabled::before, .thumb:enabled:focus-visible::before { background:Highlight; box-shadow:none; } @media(hover:hover) { :host(:not([disabled]):not(:disabled)) .track:not([aria-disabled='true']):hover:hover .thumb::before { background:Highlight; border-color:Highlight; } :host(:not([disabled]):not(:disabled)) .track:not([aria-disabled='true']):hover:hover .fill { background:var(--en-color-action); } .thumb:enabled:hover::before { background:Highlight; box-shadow:none; } } }
  `];
    declare min: number;
    declare max: number;
    declare step: number;
    declare minGap: number;
    declare name: string;
    declare label: string;
    /** Plain supporting text; slot=description takes precedence. @default '' */
    declare description: string;
    declare lowerLabel: string;
    declare upperLabel: string;
    /** Show native exact-value endpoint editors alongside the interval track. @default true */
    declare editable: boolean;
    declare disabled: boolean;
    declare readOnly: boolean;
    declare error: string;
    private interval: Interval = [0, 100];
    private revision = 0;
    private fieldsetDisabled = false;
    private gesture?: {
        id: number;
        thumb: 0 | 1;
        original: Interval;
        revision: number;
    };
    private readonly lowerModel = createDraftModel('0');
    private readonly upperModel = createDraftModel('100');
    private readonly lowerEditing = new EditingController(this, {
        model: this.lowerModel,
        control: () => this.renderRoot?.querySelector<HTMLInputElement>('input[type="number"][data-thumb="0"]') ?? null,
        onCommit: (value, reason) => this.commitEndpoint(0, value, reason),
    });
    private readonly upperEditing = new EditingController(this, {
        model: this.upperModel,
        control: () => this.renderRoot?.querySelector<HTMLInputElement>('input[type="number"][data-thumb="1"]') ?? null,
        onCommit: (value, reason) => this.commitEndpoint(1, value, reason),
    });
    private readonly defaults = new DefaultState<Interval>(this, 'value', parse, JSON.stringify, value => { this.value = value; });
    private readonly internals = typeof this.attachInternals === 'function' ? this.attachInternals() : undefined;
    private readonly adapter = this.internals ? new FormController(this, { internals: this.internals, value: () => { if (!this.name)
            return null; const data = new FormData(); for (const n of this.value)
            data.append(this.name, String(n)); return data; }, state: () => JSON.stringify(this.value), disabled: () => this.effectiveDisabled, onReset: () => this.defaults.reset(), onRestore: state => { if (typeof state === 'string')
            this.value = parse(state); }, validate: () => ({ flags: this.error ? { customError: true } : {}, message: this.error, anchor: this.renderRoot?.querySelector<HTMLElement>('.thumb') ?? undefined }) }) : undefined;
    constructor() { super(); this.min = 0; this.max = 100; this.step = 1; this.minGap = 0; this.name = ''; this.label = 'Range'; this.description = ''; this.lowerLabel = 'Minimum'; this.upperLabel = 'Maximum'; this.editable = true; this.disabled = false; this.readOnly = false; this.error = ''; }
    private get limits() { return intervalLimits(this); }
    private get effectiveDisabled() { return this.disabled || this.fieldsetDisabled; }
    private syncEndpointModels(): void {
        this.lowerModel.setValue(String(this.interval[0]));
        this.upperModel.setValue(String(this.interval[1]));
        this.lowerEditing.sync();
        this.upperEditing.sync();
    }
    private commitEndpoint(thumb: 0 | 1, raw: string, reason: string): void {
        if (reason !== 'change' && reason !== 'hydrate') return;
        const parsed = Number(raw);
        if (Number.isFinite(parsed)) this.move(thumb, parsed, 'editor');
        this.syncEndpointModels();
    }
    get value(): Interval { return [...this.interval]; }
    set value(value: Interval) { const previous = this.interval; this.interval = normalizeInterval(value, this.limits); this.revision++; this.defaults.markDirty(); this.syncEndpointModels(); this.adapter?.sync(); this.requestUpdate('value', previous); }
    get defaultValue(): Interval { return this.defaults.value; }
    set defaultValue(value: Interval) { this.defaults.value = value; }
    override attributeChangedCallback(name: string, old: string | null, value: string | null) { if (name === 'value') {
        this.defaults.attributeChanged();
        return;
    } super.attributeChangedCallback(name, old, value); }
    formDisabledCallback(disabled: boolean) { this.fieldsetDisabled = disabled; this.adapter?.formDisabled(disabled); }
    formResetCallback() { this.adapter?.formReset(); }
    formStateRestoreCallback(state: string | File | FormData, mode: 'restore' | 'autocomplete') { this.adapter?.formStateRestore(state, mode); }
    get form() { return this.internals?.form ?? null; }
    get validity() { return this.internals?.validity; }
    get validationMessage() { return this.internals?.validationMessage ?? this.error; }
    checkValidity() { this.adapter?.sync(); return this.internals?.checkValidity?.() ?? !this.error; }
    reportValidity() { this.adapter?.sync(); return this.internals?.reportValidity?.() ?? !this.error; }
    override focus(options?: FocusOptions) { this.renderRoot.querySelector<HTMLElement>('.thumb')?.focus(options); }
    private propose(value: Interval, reason: string) { if (this.effectiveDisabled || this.readOnly || value.every((v, i) => v === this.interval[i]))
        return; const previous = this.value; this.defaults.markDirty(); if (reason === 'pointer' || reason === 'keyboard') dispatchDraftInput(this, { value: JSON.stringify(value), isComposing: false, inputType: reason }); const stage = (v: Interval) => { this.interval = [...v]; this.syncEndpointModels(); this.adapter?.sync(); this.requestUpdate(); }; dispatchChange(this, { previous, proposed: value, reason, getRevision: () => this.revision, stage, rollback: stage, canCommit: () => this.isConnected && !this.effectiveDisabled && !this.readOnly && normalizeInterval(value, this.limits).every((v, i) => v === value[i]) }); }
    private move(thumb: 0 | 1, value: number, reason: string) { this.propose(moveInterval(this.value, thumb, value, this.limits), reason); }
    private key(event: KeyboardEvent, thumb: 0 | 1) { if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey)
        return; const { min, max, step, minGap } = this.limits; const rtl = this.ownerDocument.defaultView?.getComputedStyle(this).direction === 'rtl'; const delta = event.key === 'ArrowUp' || event.key === (rtl ? 'ArrowLeft' : 'ArrowRight') ? step : event.key === 'ArrowDown' || event.key === (rtl ? 'ArrowRight' : 'ArrowLeft') ? -step : event.key === 'PageUp' ? step * 10 : event.key === 'PageDown' ? -step * 10 : 0; const proposed = event.key === 'Home' ? (thumb === 0 ? min : this.value[0] + minGap) : event.key === 'End' ? (thumb === 0 ? this.value[1] - minGap : max) : delta ? this.value[thumb] + delta : undefined; if (proposed !== undefined) {
        event.preventDefault();
        this.move(thumb, proposed, 'keyboard');
    } }
    private pointerValue(event: PointerEvent) { const track = this.renderRoot.querySelector('.track')!.getBoundingClientRect(); const ratio = Math.max(0, Math.min(1, (event.clientX - track.left) / track.width)); const rtl = this.ownerDocument.defaultView?.getComputedStyle(this).direction === 'rtl'; return this.limits.min + (rtl ? 1 - ratio : ratio) * (this.limits.max - this.limits.min); }
    private down = (event: PointerEvent) => { if (!event.isPrimary || event.button !== 0 || this.effectiveDisabled || this.readOnly)
        return; const target = event.target as HTMLElement; const value = this.pointerValue(event); const thumb: 0 | 1 = target.dataset.thumb === '1' ? 1 : target.dataset.thumb === '0' ? 0 : Math.abs(value - this.value[0]) <= Math.abs(value - this.value[1]) ? 0 : 1; event.preventDefault(); this.gesture = { id: event.pointerId, thumb, original: this.value, revision: this.revision }; (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId); this.renderRoot.querySelector<HTMLElement>(`[data-thumb="${thumb}"]`)?.focus(); this.move(thumb, value, 'pointer'); };
    private drag = (event: PointerEvent) => { if (this.gesture?.id === event.pointerId)
        this.move(this.gesture.thumb, this.pointerValue(event), 'pointer'); };
    private end = (event: PointerEvent) => { if (this.gesture?.id !== event.pointerId)
        return; const previous = this.gesture.original, revision = this.gesture.revision; this.gesture = undefined; if (event.type === 'pointercancel' && revision === this.revision)
        this.propose(previous, 'cancel'); };
    override disconnectedCallback() { this.gesture = undefined; super.disconnectedCallback(); }
    protected override willUpdate(_changes: PropertyValues) {
        this.interval = normalizeInterval(this.interval, this.limits);
        if (!this.lowerModel.isComposing.get()) this.lowerModel.setValue(String(this.interval[0]));
        if (!this.upperModel.isComposing.get()) this.upperModel.setValue(String(this.interval[1]));
    }
    private thumbKey = (event: KeyboardEvent) => { const target = event.target as HTMLElement; const thumb = target.dataset.thumb === '1' ? 1 : target.dataset.thumb === '0' ? 0 : undefined; if (thumb !== undefined)
        this.key(event, thumb); };
    protected override render() { const { min, max, minGap, step } = this.limits; return html `<div class="en-field" role="group" aria-label=${this.label}><span class="en-label" part="label"><slot name="label">${this.label}</slot></span><div class="track" part="track" @pointerdown=${this.down} @pointermove=${this.drag} @pointerup=${this.end} @pointercancel=${this.end} @keydown=${this.thumbKey}><span class="fill" part="range" aria-hidden="true" style=${`inset-inline-start:${max===min?0:(this.value[0]-min)/(max-min)*100}%;inline-size:${max===min?0:(this.value[1]-this.value[0])/(max-min)*100}%;`}></span>${([0, 1] as const).map(thumb => { const ratio = max === min ? 0 : (this.value[thumb] - min) / (max - min); return html `<button class="thumb" type="button" role="slider" part=${thumb ? 'upper-thumb' : 'lower-thumb'} data-thumb=${thumb} style=${`inset-inline-start:${ratio * 100}%;`} aria-label=${thumb ? this.upperLabel : this.lowerLabel} aria-valuemin=${thumb ? this.value[0] + minGap : min} aria-valuemax=${thumb ? max : this.value[1] - minGap} aria-describedby=${this.error ? 'description error' : 'description'} aria-invalid=${this.error ? 'true' : nothing} aria-valuenow=${this.value[thumb]} aria-readonly=${String(this.readOnly)} ?disabled=${this.effectiveDisabled}></button>`; })}</div>${this.editable ? html `<div class="editors" part="editors">${([0, 1] as const).map(thumb => html `<label>${thumb ? this.upperLabel : this.lowerLabel}<input class="en-input" type="number" data-thumb=${thumb} aria-describedby=${this.error ? 'description error' : 'description'} aria-invalid=${this.error ? 'true' : nothing} min=${thumb ? this.value[0] + minGap : min} max=${thumb ? max : this.value[1] - minGap} step=${step} value=${String(this.value[thumb])} ?disabled=${this.effectiveDisabled} ?readonly=${this.readOnly}></label>`)}</div>` : nothing}${descriptionTemplate(this.description)}${this.error ? html `<div class="en-error" id="error">${this.error}</div>` : null}</div>`; }
}
export type { Interval } from '@en-reve/primitives/state/interval.js';
declare global {
    interface HTMLElementTagNameMap {
        'en-range-slider': EnRangeSlider;
    }
}
