import { entryTemplate } from '@en-reve/primitives/templates/entry.js';
import { EnElement } from '../internal/en-element.js';
import { foundationStyles, blockHostStyles } from '@en-reve/styles/foundations.js';
import { chatStyles } from '@en-reve/styles/chat.js';
/**
 * Slotted message presentation; the application owns transcript order and announcements.
 * @tagname en-chat-message
 * @slot - Message body, including authored rich content and quotations.
 * @slot author - Author display; falls back to author.
 * @slot avatar - Optional decorative or labeled avatar.
 * @slot metadata - Authored time and other message context.
 * @slot attachments - Application-owned attachment content.
 * @slot actions - Contextual buttons/menus with application handlers.
 * @slot status - Application-owned delivery or error feedback.
 * @csspart base - Article surface.
 * @csspart header - Author and metadata layout.
 * @csspart content - Message body.
 * @csspart attachments - Attachment container.
 * @csspart actions - Contextual action layout.
 * @csspart status - Delivery feedback.
 * @cssprop --en-chat-background - Message and composer surface.
 * @cssprop --en-chat-color - Message and composer text.
 * @cssprop --en-chat-border-color - Surface boundary.
 * @cssprop --en-chat-outgoing-background - Outgoing message surface.
 * @cssprop --en-chat-padding - Interior spacing.
 * @cssprop --en-chat-radius - Surface corners.
 */
export class EnChatMessage extends EnElement {
 static override properties={author:{},label:{},outgoing:{type:Boolean,reflect:true}};
 static override styles=[foundationStyles,blockHostStyles,chatStyles];
 /** Visible fallback author name; localize for the application. */
 declare author:string;
 /** Accessible article name. Empty uses author. */
 declare label:string;
 /** Use the outgoing message surface; does not reorder or announce content. */
 declare outgoing:boolean;
 constructor(){super();this.author='Participant';this.label='';this.outgoing=false;}
 /** Focus this message's named article only when explicitly requested by the application. */
 override focus(options?:FocusOptions){const article=this.renderRoot.querySelector<HTMLElement>('article');if(article){article.tabIndex=-1;article.focus(options);}}
 protected override render(){return entryTemplate({
  articleClass:'en-chat-message',headerClass:'en-chat-message__header',authorClass:'en-chat-message__author',
  metadataClass:'en-chat-message__metadata',contentClass:'en-chat-message__content',actionsClass:'en-chat-actions',
  label:this.label||this.author,author:this.author,includeStatus:true,
 });}
}
declare global {interface HTMLElementTagNameMap {'en-chat-message':EnChatMessage;}}
