import { bootSiteShell } from './shell-elements.js';
import '@en-reve/elements/define/search-input.js';
import { SiteComponentsIndexApp } from './components-index-app.js';

if (!customElements.get('en-site-components')) {
	customElements.define('en-site-components', SiteComponentsIndexApp);
}
bootSiteShell();
