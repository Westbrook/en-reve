import { tabPanelTemplate } from './template.js';
import { css } from 'lit';
import { EnElement } from '../internal/en-element.js';
import { declareElementKind } from '../internal/element-kind.js';
import { foundationStyles, blockHostStyles } from '@en-reve/styles/foundations.js';

/**
 * A persistent tab panel owned by en-tabs. Inactive content stays mounted and is hidden.
 * @tagname en-tab-panel
 * @slot - Panel content.
 * @csspart base - Content wrapper.
 */
export class EnTabPanel extends EnElement {
  static override properties = { value: { type: String, reflect: true } };
  static override styles = [foundationStyles, blockHostStyles, css`
    :host { display: block; }
    :host([hidden]) { display: none !important; }
    .en-tab-panel { min-inline-size: 0; padding-block: var(--en-space-4, 1rem); }
  `];
  declare value: string;

  constructor() {
    super();
    this.value = '';
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'tabpanel');
    if (!this.hasAttribute('tabindex')) this.tabIndex = 0;
  }

  protected override render() {
    return tabPanelTemplate();
  }
}

declareElementKind(EnTabPanel, 'tab-panel');
declare global { interface HTMLElementTagNameMap { 'en-tab-panel': EnTabPanel; } }
