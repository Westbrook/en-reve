import '@lit-labs/ssr-client/lit-element-hydrate-support.js';
import { bootSiteShell } from './shell-elements.js';
import '@en-reve/elements/define/alert.js';
import '@en-reve/elements/define/badge.js';
import '@en-reve/elements/define/card.js';
import '@en-reve/elements/define/checkbox.js';
import '@en-reve/elements/define/search-input.js';
import '@en-reve/elements/define/segmented-control.js';
import '@en-reve/elements/define/switch.js';
import '@en-reve/elements/define/text-field.js';
import { SiteThemeStudioApp } from './theme-studio-app.js';

if (!customElements.get('en-site-theme-studio')) {
	customElements.define('en-site-theme-studio', SiteThemeStudioApp);
}
bootSiteShell();
