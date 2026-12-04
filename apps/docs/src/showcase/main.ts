import '@lit-labs/ssr-client/lit-element-hydrate-support.js';
import { registerAll } from '@en-reve/elements/catalog.js';
import { ShowcaseApp } from './app.js';
import { registerDocsServiceWorker } from '../register-sw.js';

registerAll();
customElements.define('en-showcase-app', ShowcaseApp);
registerDocsServiceWorker();
