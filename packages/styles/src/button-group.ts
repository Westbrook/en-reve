import { css } from 'lit';
import { sizedStyles } from './internal/sizing.js';
import { joinedButtonStyles } from './internal/joined-buttons.js';
import { token as t } from './internal/values.js';

/** Button group host and slotted-action layout without unrelated pattern rules. */
export const buttonGroupStyles = sizedStyles(css`
  :host { display: inline-flex; vertical-align: middle; }
  :host([justified]) { display: flex; inline-size: 100%; }
  :host([hidden]) { display: none !important; }
  .en-button-group { inline-size: 100%; }
  .en-button-group ::slotted(:not([hidden]):not([data-en-group-skip])) {
    position: relative;
  }
  .en-button-group:not([data-orientation="vertical"]):not([data-nested="true"]) ::slotted(:not([hidden]):not([data-en-group-skip]):not(.en-button-group-separator):not(hr)) {
    --_en-group-item-block-size: 100%;
  }
  .en-button-group[data-justified="true"]:not([data-nested="true"]) ::slotted(:not([hidden]):not([data-en-group-skip]):not(.en-button-group-separator):not(hr)) {
    flex: 1 1 0;
    --_en-group-item-inline-size: 100%;
  }
  .en-button-group:not([data-joined="false"]):not([data-nested="true"]) ::slotted(:not([hidden]):not([data-en-group-skip])) {
    --_en-group-pressed-scale: 1;
  }
  .en-button-group:not([data-joined="false"]):not([data-orientation="vertical"]):not([data-nested="true"]) ::slotted(:not([hidden]):not([data-en-group-skip]):not(.en-button-group-separator):not(hr):not(:nth-child(1 of :not([hidden]):not([data-en-group-skip])))) {
    margin-inline-start: calc(0px - ${t('--en-border-width')});
  }
  .en-button-group:not([data-joined="false"]):not([data-orientation="vertical"]):not([data-nested="true"]) ::slotted(:not([hidden]):not([data-en-group-skip]):not(.en-button-group-separator):not(hr):not(:nth-child(1 of :not([hidden]):not([data-en-group-skip])))) {
    --_en-group-radius-ss: 0;
    --_en-group-radius-es: 0;
  }
  .en-button-group:not([data-joined="false"]):not([data-orientation="vertical"]):not([data-nested="true"]) ::slotted(:not([hidden]):not([data-en-group-skip]):not(.en-button-group-separator):not(hr):not(:nth-last-child(1 of :not([hidden]):not([data-en-group-skip])))) {
    --_en-group-radius-se: 0;
    --_en-group-radius-ee: 0;
  }
  .en-button-group[data-orientation="vertical"]:not([data-joined="false"]):not([data-nested="true"]) ::slotted(:not([hidden]):not([data-en-group-skip])) {
    margin-inline-start: 0;
    --_en-group-item-inline-size: 100%;
  }
  .en-button-group[data-orientation="vertical"]:not([data-joined="false"]):not([data-nested="true"]) ::slotted(:not([hidden]):not([data-en-group-skip]):not(.en-button-group-separator):not(hr):not(:nth-child(1 of :not([hidden]):not([data-en-group-skip])))) {
    margin-block-start: calc(0px - ${t('--en-border-width')});
    --_en-group-radius-ss: 0;
    --_en-group-radius-se: 0;
  }
  .en-button-group[data-orientation="vertical"]:not([data-joined="false"]):not([data-nested="true"]) ::slotted(:not([hidden]):not([data-en-group-skip]):not(.en-button-group-separator):not(hr):not(:nth-last-child(1 of :not([hidden]):not([data-en-group-skip])))) {
    --_en-group-radius-es: 0;
    --_en-group-radius-ee: 0;
  }
  .en-button-group ::slotted(:is([pressed="true"], [aria-pressed="true"])) { z-index: 1; }
  @media (hover: hover) {
    .en-button-group ::slotted(:hover) { z-index: 2; }
  }
  .en-button-group ::slotted(:is(:focus-within, :active)) { z-index: 3; }
  .en-button-group ::slotted(:is(.en-button-group-separator, hr)) {
    flex: none;
    margin: 0;
    border: 0;
    align-self: stretch;
    inline-size: ${t('--en-border-width')};
    background: ${t('--en-color-line')};
    pointer-events: none;
    z-index: 1;
  }
  /* Offset the following sibling's negative join margin without JS sibling tracking. */
  .en-button-group:not([data-joined="false"]):not([data-orientation="vertical"]):not([data-nested="true"]) ::slotted(:is(.en-button-group-separator, hr)) {
    margin-inline-end: ${t('--en-border-width')};
  }
  .en-button-group[data-orientation="vertical"] ::slotted(:is(.en-button-group-separator, hr)) {
    inline-size: auto;
    block-size: ${t('--en-border-width')};
  }
  .en-button-group[data-orientation="vertical"]:not([data-joined="false"]):not([data-nested="true"]) ::slotted(:is(.en-button-group-separator, hr)) {
    margin-block-end: ${t('--en-border-width')};
  }
  .en-button-group ::slotted(.en-button-group-text) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: ${t('--en-space-icon-label')};
    min-block-size: ${t('--en-size-control-min')};
    padding-inline: ${t('--en-space-control-inline')};
    background: ${t('--en-color-surface-subtle')};
    color: ${t('--en-color-text-muted')};
    border: ${t('--en-border-width')} solid ${t('--en-color-boundary')};
    box-sizing: border-box;
    font: inherit;
    font-weight: ${t('--en-font-ui-weight')};
    --_en-group-text-radius: var(--en-control-radius, ${t('--en-radius-control')});
    border-start-start-radius: var(--_en-group-radius-ss, var(--_en-group-text-radius));
    border-start-end-radius: var(--_en-group-radius-se, var(--_en-group-text-radius));
    border-end-start-radius: var(--_en-group-radius-es, var(--_en-group-text-radius));
    border-end-end-radius: var(--_en-group-radius-ee, var(--_en-group-text-radius));
  }
  ${joinedButtonStyles}
  .en-button-group[data-nested="true"] { gap: ${t('--en-space-2')}; flex-wrap: wrap; --_en-group-pressed-scale: initial; }
`);
