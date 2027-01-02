import { html, nothing, type TemplateResult } from 'lit';

export interface EntryTemplateOptions {
  readonly articleClass: string;
  readonly headerClass?: string;
  readonly authorClass: string;
  readonly authorPart?: string;
  readonly metadataClass?: string;
  readonly metadataPart?: string;
  readonly contentClass: string;
  readonly attachmentsClass?: string;
  readonly actionsClass: string;
  readonly label: string;
  readonly author: string;
  readonly hideAvatar?: boolean;
  readonly tabIndex?: number;
  readonly metadataFallback?: unknown;
  readonly includeStatus?: boolean;
}

/** Shared semantic entry article structure used by activity items and chat messages. */
export function entryTemplate(options: EntryTemplateOptions): TemplateResult {
  const avatar = options.hideAvatar
    ? html`<span aria-hidden="true"><slot name="avatar"></slot></span>`
    : html`<slot name="avatar"></slot>`;
  return html`<article class=${options.articleClass} part="base" tabindex=${options.tabIndex ?? nothing} aria-label=${options.label || nothing}>
    <header class=${options.headerClass || nothing} part="header">${avatar}<span class=${options.authorClass} part=${options.authorPart || nothing}><slot name="author">${options.author || nothing}</slot></span><span class=${options.metadataClass || nothing} part=${options.metadataPart || nothing}><slot name="metadata">${options.metadataFallback ?? nothing}</slot></span></header>
    <div class=${options.contentClass} part="content"><slot></slot></div>
    <div class=${options.attachmentsClass || nothing} part="attachments"><slot name="attachments"></slot></div>
    <div class=${options.actionsClass} part="actions"><slot name="actions"></slot></div>
    ${options.includeStatus ? html`<div part="status"><slot name="status"></slot></div>` : nothing}
  </article>`;
}
