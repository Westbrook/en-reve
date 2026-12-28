import '@lit-labs/ssr-client/lit-element-hydrate-support.js';
import { bootSiteShell } from './shell-elements.js';
import '@en-reve/elements/define/breadcrumbs.js';
import '@en-reve/elements/define/search-input.js';
import '@en-reve/elements/define/segmented-control.js';
import '@en-reve/elements/define/switch.js';
import '@en-reve/elements/define/tab.js';
import '@en-reve/elements/define/tab-panel.js';
import '@en-reve/elements/define/tabs.js';
import { SiteComponentPageApp } from './component-page-app.js';

if (!customElements.get('en-site-component')) {
	customElements.define('en-site-component', SiteComponentPageApp);
}
bootSiteShell();
