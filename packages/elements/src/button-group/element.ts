import type { PropertyValues } from 'lit';
import { EnElement } from '../internal/en-element.js';
import { foundationStyles } from '@en-reve/styles/foundations.js';
import { buttonGroupStyles } from '@en-reve/styles/button-group.js';
import { buttonGroupTemplate } from './template.js';

const GROUP_PROPS = [
  '--_en-group-radius-ss',
  '--_en-group-radius-se',
  '--_en-group-radius-es',
  '--_en-group-radius-ee',
  '--_en-group-margin-is',
  '--_en-group-margin-bs',
  '--_en-group-flex',
  '--_en-group-item-inline-size',
  '--_en-group-item-block-size',
  '--_en-group-pressed-scale',
] as const;

const OVERLAY_HOSTS = new Set([
  'en-tooltip',
  'en-popover',
  'en-menu',
  'en-hover-card',
  'en-context-menu',
  'en-dialog',
  'en-drawer',
  'en-sheet',
]);

function isSeparator(element: Element): boolean {
  return element.localName === 'hr' || element.classList.contains('en-button-group-separator');
}

function isNestedGroup(element: Element): boolean {
  return element.localName === 'en-button-group' || element.classList.contains('en-button-group');
}

function isOverlayHost(element: Element): boolean {
  return OVERLAY_HOSTS.has(element.localName);
}

function clearGroupProps(element: HTMLElement): void {
  for (const prop of GROUP_PROPS) element.style.removeProperty(prop);
}

/**
 * Groups related actions with shared joined corners, hairline separators, and optional vertical or justified layout.
 * @tagname en-button-group
 * @slot - Buttons, toggle buttons, tooltip-wrapped buttons, static text segments (`.en-button-group-text`), separators (`hr` / `.en-button-group-separator`), or nested `en-button-group` clusters.
 * @csspart base - The `role="group"` flex container.
 */
export class EnButtonGroup extends EnElement {
  static override properties = {
    label: {},
    orientation: { reflect: true },
    joined: {
      reflect: true,
      converter: {
        fromAttribute: (value: string | null) => value !== 'false',
        toAttribute: (value: boolean) => (value ? null : 'false'),
      },
    },
    justified: { type: Boolean, reflect: true },
  };
  static override styles = [foundationStyles, buttonGroupStyles];

  /** Accessible group name exposed via `aria-label` on `role="group"`. */
  declare label: string;
  /** Axis along which grouped actions are arranged. */
  declare orientation: 'horizontal' | 'vertical';
  /** Join adjacent controls with shared borders and outer-only corner radii. Set `joined="false"` to space items apart. */
  declare joined: boolean;
  /** Stretch the group to full inline width with equal-width items. */
  declare justified: boolean;

  private nested = false;
  private managed = new Set<HTMLElement>();
  private observer?: MutationObserver;

  constructor() {
    super();
    this.label = '';
    this.orientation = 'horizontal';
    this.joined = true;
    this.justified = false;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (typeof MutationObserver === 'function' && !this.observer) {
      this.observer = new MutationObserver(() => this.syncChildren());
      this.observer.observe(this, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
    }
  }

  override disconnectedCallback(): void {
    this.observer?.disconnect();
    this.observer = undefined;
    for (const element of this.managed) clearGroupProps(element);
    this.managed.clear();
    super.disconnectedCallback();
  }

  protected override updated(_changed: PropertyValues): void {
    this.syncChildren();
  }

  private syncChildren(): void {
    const slot = this.renderRoot?.querySelector('slot') as HTMLSlotElement | null;
    if (!slot || typeof slot.assignedElements !== 'function') return;
    const assigned = slot.assignedElements({ flatten: true }).filter((node): node is HTMLElement => node instanceof HTMLElement);
    const nextManaged = new Set<HTMLElement>(assigned);
    for (const previous of this.managed) {
      if (!nextManaged.has(previous)) clearGroupProps(previous);
    }
    this.managed = nextManaged;

    const visible = assigned.filter(el => !el.hidden && !isOverlayHost(el));
    const hasNested = visible.some(isNestedGroup);
    if (this.nested !== hasNested) {
      this.nested = hasNested;
      this.requestUpdate();
    }

    for (const el of assigned) clearGroupProps(el);
    if (hasNested) return;

    const vertical = this.orientation === 'vertical';
    for (let index = 0; index < visible.length; index++) {
      const el = visible[index];
      const separator = isSeparator(el);
      if (!vertical && !separator) {
        el.style.setProperty('--_en-group-item-block-size', '100%');
      }
      if (this.justified && !separator) {
        el.style.setProperty('--_en-group-flex', '1 1 0');
        el.style.setProperty('--_en-group-item-inline-size', '100%');
      }
      if (!this.joined) continue;
      if (vertical) el.style.setProperty('--_en-group-item-inline-size', '100%');
      el.style.setProperty('--_en-group-pressed-scale', '1');
      if (separator) continue;

      const isFirst = index === 0;
      const isLast = index === visible.length - 1;
      const prev = index > 0 ? visible[index - 1] : undefined;
      const overlap = !isFirst && (!prev || !isSeparator(prev));

      if (vertical) {
        if (overlap) el.style.setProperty('--_en-group-margin-bs', 'calc(0px - var(--en-border-width))');
        if (!isFirst) {
          el.style.setProperty('--_en-group-radius-ss', '0');
          el.style.setProperty('--_en-group-radius-se', '0');
        }
        if (!isLast) {
          el.style.setProperty('--_en-group-radius-es', '0');
          el.style.setProperty('--_en-group-radius-ee', '0');
        }
      } else {
        if (overlap) el.style.setProperty('--_en-group-margin-is', 'calc(0px - var(--en-border-width))');
        if (!isFirst) {
          el.style.setProperty('--_en-group-radius-ss', '0');
          el.style.setProperty('--_en-group-radius-es', '0');
        }
        if (!isLast) {
          el.style.setProperty('--_en-group-radius-se', '0');
          el.style.setProperty('--_en-group-radius-ee', '0');
        }
      }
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

declare global {
  interface HTMLElementTagNameMap {
    'en-button-group': EnButtonGroup;
  }
}
