import '@lit-labs/ssr-client/lit-element-hydrate-support.js';
import { bootSiteShell } from './shell-elements.js';
import '@en-reve/elements/define/alert.js';
import '@en-reve/elements/define/badge.js';
import '@en-reve/elements/define/card.js';
import '@en-reve/elements/define/checkbox.js';
import '@en-reve/elements/define/link.js';
import '@en-reve/elements/define/rating.js';
import '@en-reve/elements/define/segmented-control.js';
import '@en-reve/elements/define/slider.js';
import '@en-reve/elements/define/switch.js';
import '@en-reve/elements/define/tab.js';
import '@en-reve/elements/define/tab-panel.js';
import '@en-reve/elements/define/tabs.js';
import '@en-reve/elements/define/tag.js';
import '@en-reve/elements/define/text-field.js';
import { SiteThemesApp } from './themes-app.js';

if (!customElements.get('en-site-themes')) {
	customElements.define('en-site-themes', SiteThemesApp);
}
bootSiteShell();
