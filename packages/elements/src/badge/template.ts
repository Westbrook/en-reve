import { html } from 'lit';

export const badgeTemplate = () => html`
  <span class="en-badge" part="base">
    <slot class="en-badge__prefix" name="prefix"></slot><span class="en-badge__label" part="label"><slot name="label"><slot></slot></slot></span>
  </span>
`;
