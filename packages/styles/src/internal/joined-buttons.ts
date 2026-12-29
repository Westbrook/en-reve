import {css} from 'lit';
import {token as t} from './values.js';
/** Joined geometry is shared by native actions and custom-element controls. */
export const joinedButtonStyles = css`
.en-button-group { display:inline-flex; align-items:stretch; gap:${t('--en-space-2')}; flex-wrap:wrap; }
.en-button-group:not([data-orientation="vertical"]) > :not([hidden]):not(.en-button-group-separator):not(hr) { --_en-group-item-block-size:100%; }
.en-button-group[data-orientation="vertical"] { flex-direction:column; align-items:stretch; }
.en-button-group[data-justified="true"] { display:flex; inline-size:100%; }
.en-button-group[data-justified="true"] > :not([hidden]):not(.en-button-group-separator):not(hr) { flex:1 1 0; --_en-group-item-inline-size:100%; }
:is(.en-button-group:not([data-joined="false"]):not([data-nested]), :host([joined]) .en-choice-group) { gap:0; flex-wrap:nowrap; isolation:isolate; --_en-group-pressed-scale:1; }
:host([joined]) .en-choice-group { display:flex; }
:is(.en-button-group:not([data-joined="false"]), :host([joined]) .en-choice-group) > :not([hidden]) { position:relative; }
:is(.en-button-group:not([data-joined="false"]), :host([joined]) .en-choice-group) > :is([pressed]:where(:not([pressed="false"])), [aria-pressed="true"]) { z-index:1; }
@media (hover: hover) {
  :is(.en-button-group:not([data-joined="false"]), :host([joined]) .en-choice-group) > :hover { z-index:2; }
}
:is(.en-button-group:not([data-joined="false"]), :host([joined]) .en-choice-group) > :is(:focus-within,:active) { z-index:3; }
:is(.en-button-group:not([data-joined="false"]):not([data-orientation="vertical"]), :host([joined]:not([orientation="vertical"])) .en-choice-group) > :not([hidden]):not(.en-button-group-separator):not(hr):not(:nth-child(1 of :not([hidden]))) { margin-inline-start:calc(0px - ${t('--en-border-width')}); }
:is(.en-button-group:not([data-joined="false"]):not([data-orientation="vertical"]), :host([joined]:not([orientation="vertical"])) .en-choice-group) > :not([hidden]):not(:nth-child(1 of :not([hidden]))) { --_en-group-radius-ss:0; --_en-group-radius-es:0; }
:is(.en-button-group:not([data-joined="false"]):not([data-orientation="vertical"]), :host([joined]:not([orientation="vertical"])) .en-choice-group) > :not([hidden]):not(:nth-last-child(1 of :not([hidden]))) { --_en-group-radius-se:0; --_en-group-radius-ee:0; }
:is(.en-button-group[data-orientation="vertical"]:not([data-joined="false"]), :host([joined][orientation="vertical"]) .en-choice-group) > :not([hidden]) { margin-inline-start:0; --_en-group-item-inline-size:100%; }
:is(.en-button-group[data-orientation="vertical"]:not([data-joined="false"]), :host([joined][orientation="vertical"]) .en-choice-group) > :not([hidden]):not(.en-button-group-separator):not(hr):not(:nth-child(1 of :not([hidden]))) { margin-block-start:calc(0px - ${t('--en-border-width')}); }
:is(.en-button-group[data-orientation="vertical"]:not([data-joined="false"]), :host([joined][orientation="vertical"]) .en-choice-group) > :not([hidden]):not(:nth-child(1 of :not([hidden]))) { --_en-group-radius-ss:0; --_en-group-radius-se:0; }
:is(.en-button-group[data-orientation="vertical"]:not([data-joined="false"]), :host([joined][orientation="vertical"]) .en-choice-group) > :not([hidden]):not(:nth-last-child(1 of :not([hidden]))) { --_en-group-radius-es:0; --_en-group-radius-ee:0; }
.en-button-group:has(> :is(.en-button-group, en-button-group)) { gap:${t('--en-space-2')}; }
.en-button-group > :is(.en-button-group, en-button-group) { margin:0; --_en-group-radius-ss:initial; --_en-group-radius-se:initial; --_en-group-radius-es:initial; --_en-group-radius-ee:initial; }
.en-button-group-separator, .en-button-group > hr { flex:none; margin:0; border:0; align-self:stretch; inline-size:${t('--en-border-width')}; background:${t('--en-color-line')}; pointer-events:none; z-index:1; }
.en-button-group[data-orientation="vertical"] > :is(.en-button-group-separator, hr) { inline-size:auto; block-size:${t('--en-border-width')}; }
.en-button-group-text {
  display:inline-flex; align-items:center; justify-content:center; gap:${t('--en-space-icon-label')};
  min-block-size:${t('--en-size-control-min')}; padding-inline:${t('--en-space-control-inline')};
  background:${t('--en-color-surface-subtle')}; color:${t('--en-color-text-muted')};
  border:${t('--en-border-width')} solid ${t('--en-color-boundary')}; box-sizing:border-box;
  font:inherit; font-weight:${t('--en-font-ui-weight')};
  --_en-group-text-radius:var(--en-control-radius, ${t('--en-radius-control')});
  border-start-start-radius:var(--_en-group-radius-ss, var(--_en-group-text-radius));
  border-start-end-radius:var(--_en-group-radius-se, var(--_en-group-text-radius));
  border-end-start-radius:var(--_en-group-radius-es, var(--_en-group-text-radius));
  border-end-end-radius:var(--_en-group-radius-ee, var(--_en-group-text-radius));
}
`;

