import { bootSiteShell } from './shell-elements.js';
import '@en-reve/elements/define/badge.js';
import '@en-reve/elements/define/button-group.js';
import '@en-reve/elements/define/checkbox.js';
import '@en-reve/elements/define/dialog.js';
import '@en-reve/elements/define/popover.js';
import '@en-reve/elements/define/segmented-control.js';
import '@en-reve/elements/define/slider.js';
import '@en-reve/elements/define/switch.js';
import '@en-reve/elements/define/text-field.js';
import '@en-reve/elements/define/toggle-button.js';
import { SiteAccessibilityApp } from './accessibility-app.js';

if (!customElements.get('en-site-accessibility')) {
	customElements.define('en-site-accessibility', SiteAccessibilityApp);
}
bootSiteShell();
