import { bootSiteShell } from './shell-elements.js';
import '@en-reve/elements/define/segmented-control.js';
import { SiteBenchmarksApp } from './benchmarks-app.js';

if (!customElements.get('en-site-benchmarks')) {
	customElements.define('en-site-benchmarks', SiteBenchmarksApp);
}
bootSiteShell();
