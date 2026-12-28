import { bootSiteShell } from './shell-elements.js';
import '@en-reve/elements/define/badge.js';
import '@en-reve/elements/define/button-group.js';
import '@en-reve/elements/define/checkbox.js';
import '@en-reve/elements/define/progress-bar.js';
import '@en-reve/elements/define/segmented-control.js';
import '@en-reve/elements/define/slider.js';
import '@en-reve/elements/define/switch.js';
import '@en-reve/elements/define/tab.js';
import '@en-reve/elements/define/tab-panel.js';
import '@en-reve/elements/define/tabs.js';
import '@en-reve/elements/define/tag.js';
import '@en-reve/elements/define/text-field.js';
import '@en-reve/elements/define/toggle-button.js';
import { SiteHomeApp } from './home-app.js';

if (!customElements.get('en-site-home')) {
	customElements.define('en-site-home', SiteHomeApp);
}
bootSiteShell();
