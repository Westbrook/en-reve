import { EnElement } from '../internal/en-element.js';
import { foundationStyles, blockHostStyles } from '@en-reve/styles/foundations.js';
import { skeletonStyles } from '@en-reve/styles/activity.js';
import { skeletonTemplate } from './template.js';

/**
 * A decorative loading placeholder. The surrounding region owns loading status.
 * @tagname en-skeleton
 * @cssprop --en-skeleton-color - Placeholder color.
 * @cssprop --en-skeleton-size - Placeholder block size.
 * @csspart base - The placeholder surface.
 */
export class EnSkeleton extends EnElement {
  static override properties = { shape: { reflect: true } };
  static override styles = [foundationStyles, blockHostStyles, skeletonStyles];

  declare shape: 'text' | 'circle' | 'rectangle';

  constructor() {
    super();
    this.shape = 'text';
  }

  protected override render() {
    return skeletonTemplate();
  }
}

declare global { interface HTMLElementTagNameMap { 'en-skeleton': EnSkeleton; } }
