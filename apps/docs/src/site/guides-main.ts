import { bootSiteShell } from './shell-elements.js';
import '@en-reve/elements/define/tab.js';
import '@en-reve/elements/define/tab-panel.js';
import '@en-reve/elements/define/tabs.js';
import { SiteGuidesApp } from './guides-app.js';

if (!customElements.get('en-site-guides')) {
	customElements.define('en-site-guides', SiteGuidesApp);
}
bootSiteShell();
