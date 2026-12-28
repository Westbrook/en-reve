import '@lit-labs/ssr-client/lit-element-hydrate-support.js';
import '@en-reve/elements/define/button.js';
import '@en-reve/elements/define/command-palette.js';
import '@en-reve/elements/define/drawer.js';
import '@en-reve/elements/define/icon.js';
import '@en-reve/elements/define/navigation.js';
import '@en-reve/elements/define/select.js';
import { registerDocsServiceWorker } from '../register-sw.js';

export function bootSiteShell() {
	registerDocsServiceWorker();
}
