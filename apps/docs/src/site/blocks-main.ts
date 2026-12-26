import { bootSiteShell } from './shell-elements.js';
import '@en-reve/elements/define/accordion.js';
import '@en-reve/elements/define/accordion-item.js';
import '@en-reve/elements/define/alert.js';
import '@en-reve/elements/define/avatar.js';
import '@en-reve/elements/define/badge.js';
import '@en-reve/elements/define/breadcrumbs.js';
import '@en-reve/elements/define/button-group.js';
import '@en-reve/elements/define/card.js';
import '@en-reve/elements/define/checkbox.js';
import '@en-reve/elements/define/dialog.js';
import '@en-reve/elements/define/progress-bar.js';
import '@en-reve/elements/define/qr-code.js';
import '@en-reve/elements/define/rating.js';
import '@en-reve/elements/define/search-input.js';
import '@en-reve/elements/define/segmented-control.js';
import '@en-reve/elements/define/segmented-item.js';
import '@en-reve/elements/define/select-option.js';
import '@en-reve/elements/define/slider.js';
import '@en-reve/elements/define/switch.js';
import '@en-reve/elements/define/tab.js';
import '@en-reve/elements/define/tab-panel.js';
import '@en-reve/elements/define/tabs.js';
import '@en-reve/elements/define/tag.js';
import '@en-reve/elements/define/text-field.js';
import '@en-reve/elements/define/toggle-button.js';
import { SiteBlocksApp } from './blocks-app.js';

if (!customElements.get('en-site-blocks')) {
	customElements.define('en-site-blocks', SiteBlocksApp);
}
bootSiteShell();
