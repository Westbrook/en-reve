import '@lit-labs/ssr-client/lit-element-hydrate-support.js';
import { bootSiteShell } from './shell-elements.js';
import '@en-reve/elements/define/alert.js';
import '@en-reve/elements/define/badge.js';
import '@en-reve/elements/define/tab.js';
import '@en-reve/elements/define/tab-panel.js';
import '@en-reve/elements/define/tabs.js';
import { SiteAgentsApp } from './agents-app.js';

if (!customElements.get('en-site-agents')) {
	customElements.define('en-site-agents', SiteAgentsApp);
}
bootSiteShell();
