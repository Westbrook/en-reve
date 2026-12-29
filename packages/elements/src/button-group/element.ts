import type { PropertyValues } from 'lit';
import { EnElement } from '../internal/en-element.js';
import { foundationStyles } from '@en-reve/styles/foundations.js';
import { buttonGroupStyles } from '@en-reve/styles/button-group.js';
import { buttonGroupTemplate } from './template.js';
import { declareElementKind, hasElementKind } from '../internal/element-kind.js';

function isNestedGroup(element: Element): boolean {
  return hasElementKind(element, 'button-group') || element.classList.contains('en-button-group');
}

function isOverlayHost(element: Element): boolean {
  return hasElementKind(element, 'overlay');
}

/**
 * Groups related actions with optional joined corners, hairline separators, and vertical or justified layout.
 * @tagname en-button-group
 * @slot - Buttons, toggle buttons, tooltip-wrapped buttons, static text segments (`.en-button-group-text`), separators (`hr` / `.en-button-group-separator`), or nested `en-button-group` clusters.
 * @csspart base - The `role="group"` flex container.
 */
export class EnButtonGroup extends EnElement {
  static override properties = {
    label: {},
    orientation: { reflect: true },
    joined: { type: Boolean, reflect: true },
    justified: { type: Boolean, reflect: true },
  };
  static override styles = [foundationStyles, buttonGroupStyles];

  /** Accessible group name exposed via `aria-label` on `role="group"`. */
  declare label: string;
  /** Axis along which grouped actions are arranged. */
  declare orientation: 'horizontal' | 'vertical';
  /** Join adjacent controls with shared borders and outer-only corner radii. */
  declare joined: boolean;
  /** Stretch the group to full inline width with equal-width items. */
  declare justified: boolean;

  private nested = false;
  private skipped = new Set<HTMLElement>();
  private observer?: MutationObserver;

  constructor() {
    super();
    this.label = '';
    this.orientation = 'horizontal';
    this.joined = false;
    this.justified = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (typeof MutationObserver === 'function' && !this.observer) {
      this.observer = new MutationObserver(() => this.syncChildren());
      this.observer.observe(this, { childList: true, attributes: true, attributeFilter: ['hidden'] });
    }
  }

  override disconnectedCallback(): void {
    this.observer?.disconnect();
    this.observer = undefined;
    for (const element of this.skipped) element.removeAttribute('data-en-group-skip');
    this.skipped.clear();
    super.disconnectedCallback();
  }

  protected override updated(_changed: PropertyValues): void {
    this.syncChildren();
  }

  private syncChildren(): void {
    const slot = this.renderRoot?.querySelector('slot') as HTMLSlotElement | null;
    if (!slot || typeof slot.assignedElements !== 'function') return;
    const assigned = slot.assignedElements({ flatten: true }).filter((node): node is HTMLElement => node instanceof HTMLElement);
    const nextSkipped = new Set<HTMLElement>();
    let hasNested = false;
    for (const el of assigned) {
      if (isOverlayHost(el)) {
        nextSkipped.add(el);
        if (!el.hasAttribute('data-en-group-skip')) el.setAttribute('data-en-group-skip', '');
      } else if (!el.hidden && isNestedGroup(el)) {
        hasNested = true;
      }
    }
    for (const previous of this.skipped) {
      if (!nextSkipped.has(previous)) previous.removeAttribute('data-en-group-skip');
    }
    this.skipped = nextSkipped;

    if (this.nested !== hasNested) {
      this.nested = hasNested;
      this.requestUpdate();
    }
  }

  protected override render() {
    return buttonGroupTemplate({
      label: this.label,
      orientation: this.orientation === 'vertical' ? 'vertical' : 'horizontal',
      joined: this.joined,
      justified: this.justified,
      nested: this.nested,
    }, () => this.syncChildren());
  }
}

declareElementKind(EnButtonGroup, 'button-group');

declare global {
  interface HTMLElementTagNameMap {
    'en-button-group': EnButtonGroup;
  }
}
