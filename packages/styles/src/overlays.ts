import { css } from 'lit';
import { nativeSurfaceMotion, surfaceTransitions, modalSurfaceMotion } from './internal/surface-motion.js';
import { sizedStyles } from './internal/sizing.js';
import { focusStylesFor, focusClearance } from './internal/focus.js';
import { defaultCSSValue } from '@en-reve/tokens/defaults.js';
import { token as t, override as o } from './internal/values.js';

/** Generated default only; an element's responsiveQuery can select a different threshold. */
export const overlayResponsiveQuery = `(width < ${defaultCSSValue('--en-layout-dialog-collapse')})`;

/** Native dialog/popover surfaces. Elements supply positioning, modality, and focus behavior. */
export const overlayStyles = /*#__PURE__*/ (() => sizedStyles(css`
  .en-dialog, .en-drawer, .en-popover, .en-tooltip {
    /* A companion may supply this library-owned source default on the surface.
       Reset it here so nested overlays cannot inherit another surface's width. */
    --_en-source-overlay-max-inline-size: initial;
    box-sizing: border-box;
    min-inline-size: 0;
    max-inline-size: min(${o('--en-overlay-max-inline-size', css`var(--_en-source-overlay-max-inline-size, ${t('--en-layout-form-max')})`)}, calc(100% - ${t('--en-space-8')}));
    max-block-size: ${o('--en-overlay-max-block-size', css`calc(100dvh - ${t('--en-space-8')})`)};
    padding: ${o('--en-overlay-padding', t('--en-space-panel'))};
    border: ${t('--en-border-width')} solid ${o('--en-overlay-border-color', t('--en-color-boundary'))};
    border-radius: ${o('--en-overlay-radius', t('--en-radius-dialog'))};
    background: ${o('--en-overlay-background', t('--en-color-surface-raised'))};
    color: ${o('--en-overlay-color', t('--en-color-text'))};
    font: inherit;
    text-align: start;
    overflow: auto;
    overscroll-behavior: contain;
    box-shadow: ${t('--en-shadow-overlay')};
  }
  ${nativeSurfaceMotion(css`.en-popover[popover]`, css`.en-popover:popover-open`, css`.en-popover[popover]:not(:popover-open)`, 'fade')}
  ${nativeSurfaceMotion(css`.en-tooltip[popover]`, css`.en-tooltip:popover-open`, css`.en-tooltip[popover]:not(:popover-open)`, 'fade')}
  ${modalSurfaceMotion}
  .en-dialog { position: fixed; inset: 0; margin: auto; box-shadow: ${t('--en-shadow-dialog')}; }
  dialog.en-dialog, dialog.en-drawer { flex-direction: column; gap: ${t('--en-space-4')}; overflow: hidden; overflow: clip; }
  dialog.en-dialog[open], dialog.en-drawer[open] { display: flex; }
  dialog.en-dialog:not([open]), dialog.en-drawer:not([open]) { display: none; }
  .en-dialog::backdrop, .en-drawer::backdrop { background: ${t('--en-color-scrim')}; }
  /* Optional guidance contributes flex items only when native slot content exists.
     The stable description target adds no flex gap of its own. */
  .en-overlay-description, .en-overlay-description > slot { display: contents; }
  .en-overlay-description-fallback,
  .en-overlay-description > slot::slotted(:not([hidden])) { display: block; margin: 0; overflow-wrap: break-word; }
  .en-overlay-description-fallback:empty { display: none; }
  .en-overlay-header, .en-overlay-footer { display: flex; align-items: center; flex-wrap: wrap; gap: ${t('--en-space-3')}; min-inline-size: 0; }
  .en-overlay-header { justify-content: space-between; }
  .en-overlay-footer { justify-content: flex-end; gap: ${t('--en-space-actions')}; }
  .en-overlay-header > slot, .en-overlay-footer > slot { display: contents; }
  .en-overlay-body {
    --_en-overlay-focus-clearance: ${focusClearance};
    position: relative;
    flex: 1 1 auto;
    min-inline-size: 0;
    min-block-size: 0;
    /* Expand the scrollport without moving content or changing the surrounding gaps. */
    margin: calc(0px - var(--_en-overlay-focus-clearance));
    padding: var(--_en-overlay-focus-clearance);
    scroll-padding: var(--_en-overlay-focus-clearance);
    overflow: auto;
    overscroll-behavior: contain;
  }
  .en-overlay-close { margin-inline-start: auto; }
  .en-popover { position: fixed; display: flex; flex-direction: column; margin: 0; row-gap: ${t('--en-space-4')}; border-radius: ${o('--en-overlay-radius', t('--en-radius-container'))}; transform-origin: var(--en-overlay-transform-origin, var(--_en-overlay-transform-origin, center)); }
  [popover].en-popover:not(:popover-open), [popover].en-tooltip:not(:popover-open) { display: none; }
  .en-tooltip { position: fixed; inline-size: max-content; margin: 0; row-gap: ${t('--en-space-2')}; padding: ${o('--en-overlay-padding', t('--en-space-2'))}; border-radius: ${o('--en-overlay-radius', t('--en-radius-control'))}; overflow-wrap: break-word; transform-origin: var(--en-overlay-transform-origin, var(--_en-overlay-transform-origin, center)); }
  .en-overlay-content { display:contents; }
  [data-arrow].en-popover, [data-arrow].en-tooltip, :host([arrow]) :is(.en-popover, .en-tooltip) { overflow:visible; padding:0; }
  [data-arrow] > .en-overlay-content, :host([arrow]) :is(.en-popover, .en-tooltip) > .en-overlay-content {
    display:flex; flex-direction:column; gap:inherit; min-block-size:0; min-inline-size:0;
    max-block-size:inherit; box-sizing:border-box; overflow:auto; border-radius:inherit;
    padding:${o('--en-overlay-padding', t('--en-space-panel'))};
  }
  .en-tooltip[data-arrow] > .en-overlay-content, :host([arrow]) .en-tooltip > .en-overlay-content { display:block; padding:${o('--en-overlay-padding', t('--en-space-2'))}; }
  .en-overlay-arrow {
    position:absolute; width:calc(2 * ${o('--en-overlay-arrow-size', t('--en-space-2'))});
    height:${o('--en-overlay-arrow-size', t('--en-space-2'))};
    overflow:visible; pointer-events:none; visibility:hidden; transform-origin:50% 0;
    fill:${o('--en-overlay-background', t('--en-color-surface-raised'))};
    stroke:${o('--en-overlay-border-color', t('--en-color-boundary'))}; stroke-width:${t('--en-border-width')};
  }
  @media (forced-colors:active) { .en-overlay-arrow { fill:Canvas; stroke:CanvasText; } }
  /* An outside separator is clipped at viewport-flush edges, even for a drawer
     that fills the whole viewport. Keep it separate from the immediate focus cue. */
  :where(.en-drawer) { outline: ${t('--en-border-width')} solid ${o('--en-overlay-border-color', t('--en-color-boundary'))}; outline-offset: 0; }
  ${focusStylesFor(css`:where(.en-dialog, .en-drawer)`,{family:'overlay',baseShadow:t('--en-shadow-dialog'),baseTransitions:surfaceTransitions})}
  ${focusStylesFor(css`.en-popover`,{family:'overlay',baseShadow:t('--en-shadow-overlay'),baseTransitions:surfaceTransitions})}
  .en-drawer {
    position: fixed;
    margin: 0;
    inset: auto;
    inset-block: 0;
    inset-inline-end: 0;
    inline-size: min(${o('--en-overlay-max-inline-size', t('--en-layout-form-max'))}, 100%);
    max-inline-size: 100%;
    block-size: 100%;
    max-block-size: 100%;
    border-radius: 0;
    border-width: 0;
    box-shadow: ${t('--en-shadow-dialog')};
  }
  .en-drawer[data-placement='start'] { inset-inline-end: auto; inset-inline-start: 0; }
  .en-drawer[data-placement='left'] { inset-inline: auto; left: 0; right: auto; }
  .en-drawer[data-placement='right'] { inset-inline: auto; left: auto; right: 0; }
  .en-drawer[data-placement='top'], .en-drawer[data-placement='bottom'] { inset-inline: 0; inline-size: 100%; block-size: auto; max-block-size: ${o('--en-overlay-max-block-size', css`calc(100dvh - ${t('--en-space-8')})`)}; }
  .en-drawer[data-placement='top'] { inset-block-start: 0; inset-block-end: auto; }
  .en-drawer[data-placement='bottom'] { inset-block-start: auto; inset-block-end: 0; }
  @media (forced-colors: active) {
    .en-dialog, .en-drawer, .en-popover, .en-tooltip { color: CanvasText; background: Canvas; border-color: CanvasText; box-shadow: none; }
    :where(.en-drawer) { outline-color: CanvasText; }
    :where(.en-dialog, .en-drawer, .en-popover):focus-visible { outline-color: Highlight; }
  }
`))();

/** Scoped modal dialog and drawer styles for EnDialog/EnDrawer shadow roots. */
export const dialogOverlayStyles = /*#__PURE__*/ (() => sizedStyles(css`
  .en-dialog, .en-drawer {
    --_en-source-overlay-max-inline-size: initial;
    box-sizing: border-box;
    min-inline-size: 0;
    max-inline-size: min(${o('--en-overlay-max-inline-size', css`var(--_en-source-overlay-max-inline-size, ${t('--en-layout-form-max')})`)}, calc(100% - ${t('--en-space-8')}));
    max-block-size: ${o('--en-overlay-max-block-size', css`calc(100dvh - ${t('--en-space-8')})`)};
    padding: ${o('--en-overlay-padding', t('--en-space-panel'))};
    border: ${t('--en-border-width')} solid ${o('--en-overlay-border-color', t('--en-color-boundary'))};
    border-radius: ${o('--en-overlay-radius', t('--en-radius-dialog'))};
    background: ${o('--en-overlay-background', t('--en-color-surface-raised'))};
    color: ${o('--en-overlay-color', t('--en-color-text'))};
    font: inherit;
    text-align: start;
    overflow: hidden;
    overflow: clip;
    overscroll-behavior: contain;
    box-shadow: ${t('--en-shadow-overlay')};
  }
  ${modalSurfaceMotion}
  .en-dialog { position: fixed; inset: 0; margin: auto; box-shadow: ${t('--en-shadow-dialog')}; }
  dialog.en-dialog, dialog.en-drawer { flex-direction: column; gap: ${t('--en-space-4')}; }
  dialog.en-dialog[open], dialog.en-drawer[open] { display: flex; }
  dialog.en-dialog:not([open]), dialog.en-drawer:not([open]) { display: none; }
  .en-dialog::backdrop, .en-drawer::backdrop { background: ${t('--en-color-scrim')}; }
  .en-overlay-description, .en-overlay-description > slot { display: contents; }
  .en-overlay-description-fallback,
  .en-overlay-description > slot::slotted(:not([hidden])) { display: block; margin: 0; overflow-wrap: break-word; }
  .en-overlay-description-fallback:empty { display: none; }
  .en-overlay-header, .en-overlay-footer { display: flex; align-items: center; flex-wrap: wrap; gap: ${t('--en-space-3')}; min-inline-size: 0; }
  .en-overlay-header { justify-content: space-between; }
  .en-overlay-footer { justify-content: flex-end; gap: ${t('--en-space-actions')}; }
  .en-overlay-header > slot, .en-overlay-footer > slot { display: contents; }
  .en-overlay-body {
    --_en-overlay-focus-clearance: ${focusClearance};
    position: relative;
    flex: 1 1 auto;
    min-inline-size: 0;
    min-block-size: 0;
    margin: calc(0px - var(--_en-overlay-focus-clearance));
    padding: var(--_en-overlay-focus-clearance);
    scroll-padding: var(--_en-overlay-focus-clearance);
    overflow: auto;
    overscroll-behavior: contain;
  }
  .en-overlay-close { margin-inline-start: auto; }
  :where(.en-drawer) { outline: ${t('--en-border-width')} solid ${o('--en-overlay-border-color', t('--en-color-boundary'))}; outline-offset: 0; }
  ${focusStylesFor(css`:where(.en-dialog, .en-drawer)`,{family:'overlay',baseShadow:t('--en-shadow-dialog'),baseTransitions:surfaceTransitions})}
  .en-drawer {
    position: fixed;
    margin: 0;
    inset: auto;
    inset-block: 0;
    inset-inline-end: 0;
    inline-size: min(${o('--en-overlay-max-inline-size', t('--en-layout-form-max'))}, 100%);
    max-inline-size: 100%;
    block-size: 100%;
    max-block-size: 100%;
    border-radius: 0;
    border-width: 0;
    box-shadow: ${t('--en-shadow-dialog')};
  }
  .en-drawer[data-placement='start'] { inset-inline-end: auto; inset-inline-start: 0; }
  .en-drawer[data-placement='left'] { inset-inline: auto; left: 0; right: auto; }
  .en-drawer[data-placement='right'] { inset-inline: auto; left: auto; right: 0; }
  .en-drawer[data-placement='top'], .en-drawer[data-placement='bottom'] { inset-inline: 0; inline-size: 100%; block-size: auto; max-block-size: ${o('--en-overlay-max-block-size', css`calc(100dvh - ${t('--en-space-8')})`)}; }
  .en-drawer[data-placement='top'] { inset-block-start: 0; inset-block-end: auto; }
  .en-drawer[data-placement='bottom'] { inset-block-start: auto; inset-block-end: 0; }
  @media (forced-colors: active) {
    .en-dialog, .en-drawer { color: CanvasText; background: Canvas; border-color: CanvasText; box-shadow: none; }
    :where(.en-drawer) { outline-color: CanvasText; }
    :where(.en-dialog, .en-drawer):focus-visible { outline-color: Highlight; }
  }
`))();

const floatingBaseProps = () => css`
  --_en-source-overlay-max-inline-size: initial;
  box-sizing: border-box;
  min-inline-size: 0;
  max-inline-size: min(${o('--en-overlay-max-inline-size', css`var(--_en-source-overlay-max-inline-size, ${t('--en-layout-form-max')})`)}, calc(100% - ${t('--en-space-8')}));
  max-block-size: ${o('--en-overlay-max-block-size', css`calc(100dvh - ${t('--en-space-8')})`)};
  border: ${t('--en-border-width')} solid ${o('--en-overlay-border-color', t('--en-color-boundary'))};
  background: ${o('--en-overlay-background', t('--en-color-surface-raised'))};
  color: ${o('--en-overlay-color', t('--en-color-text'))};
  font: inherit;
  text-align: start;
  overflow: auto;
  overscroll-behavior: contain;
  box-shadow: ${t('--en-shadow-overlay')};
`;

const floatingArrowRules = () => css`
  .en-overlay-content { display:contents; }
  .en-overlay-arrow {
    position:absolute; width:calc(2 * ${o('--en-overlay-arrow-size', t('--en-space-2'))});
    height:${o('--en-overlay-arrow-size', t('--en-space-2'))};
    overflow:visible; pointer-events:none; visibility:hidden; transform-origin:50% 0;
    fill:${o('--en-overlay-background', t('--en-color-surface-raised'))};
    stroke:${o('--en-overlay-border-color', t('--en-color-boundary'))}; stroke-width:${t('--en-border-width')};
  }
  @media (forced-colors:active) { .en-overlay-arrow { fill:Canvas; stroke:CanvasText; } }
`;

/** Scoped floating surface styles for EnPopover shadow roots without tooltip rules. */
export const popoverSurfaceStyles = /*#__PURE__*/ (() => sizedStyles(css`
  .en-popover {
    ${floatingBaseProps()}
    position: fixed; display: flex; flex-direction: column; margin: 0; row-gap: ${t('--en-space-4')};
    padding: ${o('--en-overlay-padding', t('--en-space-panel'))};
    border-radius: ${o('--en-overlay-radius', t('--en-radius-container'))};
  }
  ${nativeSurfaceMotion(css`.en-popover[popover]`, css`.en-popover:popover-open`, css`.en-popover[popover]:not(:popover-open)`, 'fade')}
  [popover].en-popover:not(:popover-open) { display: none; }
  ${floatingArrowRules()}
  [data-arrow].en-popover, :host([arrow]) .en-popover { overflow:visible; padding:0; }
  [data-arrow] > .en-overlay-content, :host([arrow]) .en-popover > .en-overlay-content {
    display:flex; flex-direction:column; gap:inherit; min-block-size:0; min-inline-size:0;
    max-block-size:inherit; box-sizing:border-box; overflow:auto; border-radius:inherit;
    padding:${o('--en-overlay-padding', t('--en-space-panel'))};
  }
  ${focusStylesFor(css`.en-popover`,{family:'overlay',baseShadow:t('--en-shadow-overlay'),baseTransitions:surfaceTransitions})}
  @media (forced-colors: active) {
    .en-popover { color: CanvasText; background: Canvas; border-color: CanvasText; box-shadow: none; }
    :where(.en-popover):focus-visible { outline-color: Highlight; }
  }
`))();

/** Scoped floating surface styles for EnTooltip shadow roots without popover focus rules. */
export const tooltipSurfaceStyles = /*#__PURE__*/ (() => sizedStyles(css`
  .en-tooltip {
    ${floatingBaseProps()}
    position: fixed; inline-size: max-content; margin: 0; row-gap: ${t('--en-space-2')};
    padding: ${o('--en-overlay-padding', t('--en-space-2'))};
    border-radius: ${o('--en-overlay-radius', t('--en-radius-control'))};
    overflow-wrap: break-word;
  }
  ${nativeSurfaceMotion(css`.en-tooltip[popover]`, css`.en-tooltip:popover-open`, css`.en-tooltip[popover]:not(:popover-open)`, 'fade')}
  [popover].en-tooltip:not(:popover-open) { display: none; }
  ${floatingArrowRules()}
  [data-arrow].en-tooltip, :host([arrow]) .en-tooltip { overflow:visible; padding:0; }
  .en-tooltip[data-arrow] > .en-overlay-content, :host([arrow]) .en-tooltip > .en-overlay-content {
    display:block; min-block-size:0; min-inline-size:0; max-block-size:inherit; box-sizing:border-box; overflow:auto; border-radius:inherit;
    padding:${o('--en-overlay-padding', t('--en-space-2'))};
  }
  @media (forced-colors: active) {
    .en-tooltip { color: CanvasText; background: Canvas; border-color: CanvasText; box-shadow: none; }
  }
`))();

/** Combined floating surface styles for EnPopover/EnTooltip shadow roots. */
export const popoverOverlayStyles = /*#__PURE__*/ (() => sizedStyles(css`
  .en-popover, .en-tooltip {
    ${floatingBaseProps()}
    padding: ${o('--en-overlay-padding', t('--en-space-panel'))};
    border-radius: ${o('--en-overlay-radius', t('--en-radius-dialog'))};
  }
  ${nativeSurfaceMotion(css`.en-popover[popover]`, css`.en-popover:popover-open`, css`.en-popover[popover]:not(:popover-open)`, 'fade')}
  ${nativeSurfaceMotion(css`.en-tooltip[popover]`, css`.en-tooltip:popover-open`, css`.en-tooltip[popover]:not(:popover-open)`, 'fade')}
  .en-popover { position: fixed; display: flex; flex-direction: column; margin: 0; row-gap: ${t('--en-space-4')}; border-radius: ${o('--en-overlay-radius', t('--en-radius-container'))}; }
  [popover].en-popover:not(:popover-open), [popover].en-tooltip:not(:popover-open) { display: none; }
  .en-tooltip { position: fixed; inline-size: max-content; margin: 0; row-gap: ${t('--en-space-2')}; padding: ${o('--en-overlay-padding', t('--en-space-2'))}; border-radius: ${o('--en-overlay-radius', t('--en-radius-control'))}; overflow-wrap: break-word; }
  ${floatingArrowRules()}
  [data-arrow].en-popover, [data-arrow].en-tooltip, :host([arrow]) :is(.en-popover, .en-tooltip) { overflow:visible; padding:0; }
  [data-arrow] > .en-overlay-content, :host([arrow]) :is(.en-popover, .en-tooltip) > .en-overlay-content {
    display:flex; flex-direction:column; gap:inherit; min-block-size:0; min-inline-size:0;
    max-block-size:inherit; box-sizing:border-box; overflow:auto; border-radius:inherit;
    padding:${o('--en-overlay-padding', t('--en-space-panel'))};
  }
  .en-tooltip[data-arrow] > .en-overlay-content, :host([arrow]) .en-tooltip > .en-overlay-content { display:block; padding:${o('--en-overlay-padding', t('--en-space-2'))}; }
  ${focusStylesFor(css`.en-popover`,{family:'overlay',baseShadow:t('--en-shadow-overlay'),baseTransitions:surfaceTransitions})}
  @media (forced-colors: active) {
    .en-popover, .en-tooltip { color: CanvasText; background: Canvas; border-color: CanvasText; box-shadow: none; }
    :where(.en-popover):focus-visible { outline-color: Highlight; }
  }
`))();
