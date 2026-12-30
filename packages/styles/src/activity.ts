import { css } from 'lit';
import { sizedStyles } from './internal/sizing.js';
import { token as t, override as o } from './internal/values.js';

const spinnerRules = () => css`
  :host { contain: layout style; }
  .en-spinner {
    display: inline-block;
    flex: none;
    inline-size: ${t('--en-size-spinner')};
    block-size: ${t('--en-size-spinner')};
    border: ${t('--en-size-spinner-stroke')} solid currentColor;
    border-inline-end-color: ${t('--en-color-line')};
    border-radius: ${t('--en-radius-pill')};
    animation: en-style-spin ${t('--en-duration-spin')} linear infinite;
  }
  @keyframes en-style-spin { to { transform: rotate(1turn); } }
  @media (prefers-reduced-motion: reduce) { .en-spinner { animation: none; } }
`;

const skeletonRules = () => css`
  :host { contain: layout style; }
  .en-skeleton { display: block; inline-size: 100%; block-size: ${o('--en-skeleton-size', t('--en-size-skeleton-line'))}; background: ${o('--en-skeleton-color', t('--en-color-surface-subtle'))}; border-radius: ${t('--en-radius-control')}; }
  .en-skeleton[data-shape='circle'], :host([shape='circle']) .en-skeleton { inline-size: ${o('--en-skeleton-size', t('--en-size-avatar'))}; block-size: ${o('--en-skeleton-size', t('--en-size-avatar'))}; border-radius: ${t('--en-radius-pill')}; }
  .en-skeleton[data-shape='rectangle'], :host([shape='rectangle']) .en-skeleton { block-size: ${o('--en-skeleton-size', t('--en-space-16'))}; }
`;

/** Leaf stylesheet for spinner busy indicators without skeleton placeholder rules. */
export const spinnerStyles = /*#__PURE__*/ (() => sizedStyles(css`
  ${spinnerRules()}
  @media (forced-colors: active) { .en-spinner { border-color: CanvasText; border-inline-end-color: GrayText; } }
`))();

/** Leaf stylesheet for skeleton placeholders without spinner keyframes. */
export const skeletonStyles = /*#__PURE__*/ (() => sizedStyles(css`
  ${skeletonRules()}
  @media (forced-colors: active) { .en-skeleton { background: Canvas; border: ${t('--en-border-width')} solid GrayText; } }
`))();

/** Combined stylesheet for loading indicators and placeholders. */
export const activityStyles = /*#__PURE__*/ (() => sizedStyles(css`
  ${spinnerRules()}
  ${skeletonRules()}
  @media (forced-colors: active) { .en-spinner { border-color: CanvasText; border-inline-end-color: GrayText; } .en-skeleton { background: Canvas; border: ${t('--en-border-width')} solid GrayText; } }
`))();
