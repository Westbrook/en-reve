import { registerAll } from '@en-reve/elements/catalog.js';
import { ThemeStudiesApp } from './app.js';
import { registerDocsServiceWorker } from '../register-sw.js';

registerAll();
customElements.define('en-theme-studies-app', ThemeStudiesApp);
registerDocsServiceWorker();
