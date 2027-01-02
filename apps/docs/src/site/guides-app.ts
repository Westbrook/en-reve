import { html } from 'lit';
import { acceptValueChange } from '../change-consumption.js';
import { COMPONENT_COUNT, THEME_COUNT } from './catalog-data.js';
import { EnSitePage, type SiteNavSection } from './shell.js';

type FrameworkTab = 'html' | 'lit' | 'react' | 'vue' | 'svelte';

const FRAMEWORK_SNIPPETS: Record<FrameworkTab, { label: string; filename: string; code: string }> = {
	html: {
		label: 'HTML / ESM',
		filename: 'app.js',
		code: `// Load tokens through your stylesheet bundler or copy default.css to a served asset URL:
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/button.js';
import '@en-reve/elements/define/switch.js';

// HTML markup:
// <en-switch id="sync-toggle" label="Auto-save drafts" checked></en-switch>
// <en-button variant="primary">Publish</en-button>

const toggle = document.querySelector('#sync-toggle');
toggle?.addEventListener('en-change', (event) => {
  console.log('Accepted:', event.detail.proposed);
});`,
	},
	lit: {
		label: 'Lit',
		filename: 'settings-panel.ts',
		code: `import { LitElement, html } from 'lit';
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/switch.js';
import '@en-reve/elements/define/button.js';

export class SettingsPanel extends LitElement {
  private autoSave = true;

  render() {
    return html\`
      <en-switch
        label="Auto-save drafts"
        ?checked=\${this.autoSave}
        @en-change=\${(e: CustomEvent<{ proposed: boolean }>) => {
          this.autoSave = e.detail.proposed;
          this.requestUpdate();
        }}
      ></en-switch>
    \`;
  }
}`,
	},
	react: {
		label: 'React 19',
		filename: 'SettingsPanel.tsx',
		code: `import { useState } from 'react';
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/switch.js';

// React 19 maps custom element events via 'on<exact-event-name>' (onen-change):
export function SettingsPanel() {
  const [autoSave, setAutoSave] = useState(true);
  return (
    <en-switch
      label="Auto-save drafts"
      checked={autoSave}
      onen-change={(e: CustomEvent<{ proposed: boolean }>) => {
        setAutoSave(e.detail.proposed);
      }}
    />
  );
}`,
	},
	vue: {
		label: 'Vue 3',
		filename: 'SettingsPanel.vue',
		code: `<script setup lang="ts">
import { ref } from 'vue';
import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/switch.js';

const autoSave = ref(true);
function onChange(e: CustomEvent<{ proposed: boolean }>) {
  autoSave.value = e.detail.proposed;
}
</script>

<template>
  <en-switch label="Auto-save drafts" :checked="autoSave" @en-change="onChange" />
</template>`,
	},
	svelte: {
		label: 'Svelte 5',
		filename: 'SettingsPanel.svelte',
		code: `<script lang="ts">
  import '@en-reve/tokens/default.css';
  import '@en-reve/elements/define/switch.js';
  let autoSave = $state(true);
</script>

<en-switch
  label="Auto-save drafts"
  checked={autoSave}
  onen-change={(e: CustomEvent<{ proposed: boolean }>) => {
    autoSave = e.detail.proposed;
  }}
></en-switch>`,
	},
};

export class SiteGuidesApp extends EnSitePage {
	protected readonly activeSection: SiteNavSection = 'guides';
	private activeFramework: FrameworkTab = 'html';

	protected renderPage() {
		return html`
			<div class="site-doc-layout">
				<nav class="site-doc-sidebar" aria-label="Handbook sections">
					<a href="#install">Installation</a>
					<a href="#quickstart">Explicit Registration</a>
					<a href="#transactions">Transactional State</a>
					<a href="#ssr">SSR &amp; DSD Hydration</a>
					<a href="#choosing-components">Choosing a Component</a>
					<a href="#theming">Three-Tier Theming</a>
					<a href="#frameworks">Framework Integration</a>
					<a href="#agents">Skills &amp; Machine Contracts</a>
				</nav>

				<article class="site-doc-article">
					<header style="display:grid;gap:0.75rem">
						<h1 class="site-h1">Adopt En Reve without surprises.</h1>
						<p class="site-lede">
							Explicit element registration, synchronous cancelable transactions, zero-CLS server rendering, and machine-verified contracts across all ${COMPONENT_COUNT} elements and ${THEME_COUNT} themes.
						</p>
					</header>

					<section id="install" class="site-doc-section" aria-labelledby="install-title">
						<h2 id="install-title" class="site-h2">Installation &amp; Stylesheet Setup</h2>
						<p>
							The <code>@en-reve/*</code> packages are consumable as standard workspace or tarball dependencies from a checkout prior to public npm registry publication. Pack tarballs locally or link the workspace packages, then load <code>@en-reve/tokens/default.css</code> once through your stylesheet pipeline:
						</p>
						${this.renderCodeBox('install-from-checkout.sh', `# From an en-reve checkout, build and pack consumable tarballs:
git clone https://github.com/Westbrook/en-reve.git
npm --prefix en-reve ci && npm --prefix en-reve run build
npm --prefix en-reve pack --workspaces --pack-destination ./vendor

# In your application project:
npm install ./vendor/en-reve-tokens-0.1.0.tgz \\
            ./vendor/en-reve-styles-0.1.0.tgz \\
            ./vendor/en-reve-primitives-0.1.0.tgz \\
            ./vendor/en-reve-elements-0.1.0.tgz`, 'guide-install')}
						<p>
							Native browser JS import maps do not resolve <code>&lt;link rel="stylesheet"&gt;</code> specifiers — import <code>@en-reve/tokens/default.css</code> in your bundler entry (Vite, Rollup, Webpack) or copy <code>node_modules/@en-reve/tokens/dist/default.css</code> to a served static URL. Optional native CSS helpers (<code>@en-reve/styles/buttons.css</code>, <code>links.css</code>, <code>table.css</code>, <code>scroll-area.css</code>, <code>typography.css</code>) follow the same contract.
						</p>
					</section>

					<section id="quickstart" class="site-doc-section" aria-labelledby="qs-title">
						<h2 id="qs-title" class="site-h2">Explicit Registration &amp; Authored Children</h2>
						<p>
							Class, definition, catalog, and barrel imports register nothing implicitly. Import dedicated <code>define/&lt;name&gt;.js</code> modules for the elements you render. Generated internal child dependencies register automatically, whereas authored child elements (<code>en-tab</code>, <code>en-tab-panel</code>, <code>en-choice-option</code>, <code>en-choice-option</code>, <code>en-menu-item</code>, <code>en-accordion-item</code>, <code>en-radio</code>, <code>en-tree-item</code>) keep explicit registration:
						</p>
						${this.renderCodeBox('registration.ts', `import '@en-reve/tokens/default.css';
import '@en-reve/elements/define/tabs.js';
import '@en-reve/elements/define/tab.js';
import '@en-reve/elements/define/tab-panel.js';

// Or import pure classes for custom or scoped registries:
import { EnButton } from '@en-reve/elements/button.js';
customElements.define('en-button', EnButton);`, 'guide-reg')}
						<p>
							Under scoped custom-element registries where tag names may be aliased, components match sibling controls, children, and triggers through the versioned capability symbol <code>Symbol.for('@en-reve/elements/kind/v1')</code> rather than DOM tag names. Pre-upgrade trigger and child references bind automatically once registered via <code>ChildUpgrades</code>. For example, <code>en-tooltip</code> describes native <code>&lt;button&gt;</code>, <code>en-button</code>, <code>en-toggle-button</code>, and any aliased button capability holder, while popovers, dialogs, menus, and color pickers intentionally exclude <code>toggle-button</code> so <code>aria-pressed</code> never mixes with <code>aria-haspopup</code>/<code>aria-expanded</code>.
						</p>
					</section>

					<section id="transactions" class="site-doc-section" aria-labelledby="tx-title">
						<h2 id="tx-title" class="site-h2">Transactional State (en-change)</h2>
						<p>
							Semantic user changes dispatch one synchronous, cancelable <code>en-change</code> event whose <code>event.detail.proposed</code> holds the candidate state. Call <code>event.preventDefault()</code> synchronously to reject and roll back; authoritative property writes from application code are silent and never fire feedback loops.
						</p>
						${this.renderCodeBox('transaction.ts', `input.addEventListener('en-change', (event) => {
  const next = event.detail.proposed;
  if (!isValidSlug(next)) {
    event.preventDefault(); // Reverts accepted value without stealing focus
    return;
  }
  store.setSlug(next);
});`, 'guide-tx')}
						<p>
							<code>en-input</code> observes live typing drafts and IME composition; it is non-cancelable. <code>EditingController</code> owns the live native control value so drafts and cursor selection survive re-renders and pre-upgrade edits.
						</p>
					</section>

					<section id="ssr" class="site-doc-section" aria-labelledby="ssr-title">
						<h2 id="ssr-title" class="site-h2">SSR &amp; Declarative Shadow DOM</h2>
						<p>
							<code>@en-reve/ssr</code> renders custom elements to Declarative Shadow DOM HTML on Node without implicit global DOM shims on pure imports. Keep request state instance-local rather than in mutable module-level Signals so server and first-client snapshots match with <code>0.0000</code> CLS.
						</p>
						${this.renderCodeBox('server-render.ts', `import '@lit-labs/ssr/lib/install-global-dom-shim.js';
import { html } from 'lit';
import { renderToString } from '@en-reve/ssr';
import '@en-reve/elements/define/button.js';

const markup = await renderToString(html\`<en-button variant="primary">Launch</en-button>\`);`, 'guide-ssr')}
					</section>

					<section id="theming" class="site-doc-section" aria-labelledby="theme-title">
						<h2 id="theme-title" class="site-h2">Three-Tier Theming</h2>
						<p>
							En Reve separates full design-language compilation from scoped overrides and structural styling so themes compose predictably:
						</p>
						<div class="site-grid-3">
							<article class="site-card site-card-subtle">
								<h3 class="site-h3">Systematic</h3>
								<p>Compile full light/dark token pairs with <code>@en-reve/tokens</code> (<code>resolveTheme</code> + <code>createThemePair</code>). Resets optional component pins at boundaries.</p>
							</article>
							<article class="site-card site-card-subtle">
								<h3 class="site-h3">Precision</h3>
								<p>Apply partial patches or set documented <code>--en-*</code> group and component variables on any subtree. Preserves unspecified pins cleanly.</p>
							</article>
							<article class="site-card site-card-subtle">
								<h3 class="site-h3">Explicit</h3>
								<p>Style documented <code>::part()</code> surfaces, slots, and native <code>@en-reve/styles/*</code> helpers without touching shadow internals.</p>
							</article>
						</div>
						<p>
							Explore all compiled themes in the <a href=${this.href('/themes/')}>Themes Gallery</a> or customize tokens live in <a href=${this.href('/themes/studio/')}>Theme Studio</a>.
						</p>
					</section>

					<section id="frameworks" class="site-doc-section" aria-labelledby="fw-title">
						<h2 id="fw-title" class="site-h2">Framework Integration</h2>
						<p>
							Standard custom elements with explicit registration work across HTML, Lit, React 19 (note <code>onen-change</code> for custom events), Vue 3, and Svelte 5.
						</p>
						<en-tabs
							label="Framework examples"
							.value=${this.activeFramework}
							@en-change=${(event: CustomEvent<{ proposed: string }>) => {
								acceptValueChange<string>(event, val => {
									this.activeFramework = val as FrameworkTab;
									this.requestUpdate();
									return this.activeFramework;
								});
							}}
						>
							${(Object.keys(FRAMEWORK_SNIPPETS) as FrameworkTab[]).map(key => {
								const fw = FRAMEWORK_SNIPPETS[key];
								return html`
									<en-tab id=${`guide-fw-tab-${key}`} slot="tab" value=${key}>${fw.label}</en-tab>
									<en-tab-panel id=${`guide-fw-panel-${key}`} slot="panel" value=${key}>
										<div class="site-tabs-panel">
											${this.renderCodeBox(fw.filename, fw.code, `guide-fw-${key}`)}
										</div>
									</en-tab-panel>
								`;
							})}
						</en-tabs>
					</section>

					<section id="choosing-components" class="site-doc-section" aria-labelledby="choosing-title">
						<h2 id="choosing-title" class="site-h2">Choosing a Component</h2>
						<p>
							When two components look similar at a glance, their accessibility role, form participation, or ownership boundary determines which one fits. Use these six decision tables to pick the right element:
						</p>
						<ul class="site-list">
							<li><strong>Selection &amp; Choice</strong>: Use <code>en-segmented-control</code> for compact single-value mutually exclusive switching (native radio semantics, string value) and <code>en-radio-group</code> for vertical/slotted single-choice forms. Use <code>en-toggle-group</code> for persistent toolbar-style toggle actions (<code>aria-pressed</code>, optional icons, multi or optional-empty single selection). Use <code>en-checkbox-group</code> for multi-choice form fields (with optional <code>cards</code>), <code>en-multiselect</code> for searchable multi-value catalogs, <code>en-combobox</code> for searchable single-value catalogs, and <code>en-selection-collection</code> when items need independent per-row and bulk action buttons. Author declarative choices across all choice/select owners with <code>en-choice-option</code>.</li>
							<li><strong>Text &amp; Numeric Inputs</strong>: Use <code>en-text-field</code> for single-line text, email, password, URL, telephone, and search (<code>type="search"</code>, with optional <code>adorned</code> prefix/suffix/help-action slots). Use <code>en-otp-field</code> for fixed-length verification codes, <code>en-textarea</code> for plain multiline text, <code>en-token-editor</code> for atomic mentions/tokens without ProseMirror, and <code>en-rich-text-editor</code> for full formatted documents. Use <code>en-slider</code> for a single numeric value and <code>en-range-slider</code> for a bounded two-endpoint interval.</li>
							<li><strong>Modals &amp; Floating Overlays</strong>: Use <code>en-dialog</code> for centered modal dialogs (or responsive mobile sheets), <code>en-drawer</code> for edge-attached modal panels with <code>placement</code>, and <code>en-sheet</code> for resizable bottom sheets with discrete snap points (<code>en-snap-change</code>). Use <code>en-tooltip</code> for non-interactive text on hover/focus, <code>en-popover</code> for click-triggered interactive nonmodal dialogs, <code>en-hover-card</code> for hover-triggered interactive previews (sharing <code>show-delay</code> / <code>hide-delay</code> with <code>en-tooltip</code>), <code>en-menu</code> for command menu buttons, and <code>en-context-menu</code> for right-click / Shift+F10 / long-press invocation.</li>
							<li><strong>Action Containers</strong>: Use <code>en-button-group</code> for visual clustering (<code>joined</code>, <code>justified</code>, <code>orientation</code>) with natural Tab order; use <code>en-toolbar</code> for roving arrow-key command bars (including nested <code>en-button-group</code> clusters); use <code>en-action-overflow</code> for width-measured responsive overflow into a disclosure; and use <code>en-menubar</code> for desktop-style nested command menus.</li>
							<li><strong>Status &amp; Feedback</strong>: Use <code>en-badge</code> for read-only semantic status indicators and counts (<code>variant</code>, <code>prefix</code> slot), and <code>en-tag</code> for user-applied or removable collection tokens (<code>en-action</code>). Use <code>en-alert</code> for inline contextual status, <code>en-toast</code> + <code>en-toast-region</code> for queued viewport notifications, and <code>en-validation-summary</code> for form-level error links.</li>
							<li><strong>Feeds &amp; Messaging</strong>: Use <code>en-activity-feed</code> + <code>en-activity-item</code> for historical or paginated audit/activity logs, and <code>en-transcript</code> + <code>en-chat-message</code> (with optional <code>renderMessage</code>) for live streaming conversations with scroll-pinning and unread counts.</li>
						</ul>
					</section>

					<section id="agents" class="site-doc-section" aria-labelledby="agents-title">
						<h2 id="agents-title" class="site-h2">Agent Skills &amp; Machine Contracts</h2>
						<p>
							Install all 7 portable En Reve skills into Claude Code, Cursor, Codex, or Antigravity so coding agents route automatically to verified token, accessibility, and registration rules:
						</p>
						${this.renderCodeBox('Install portable skills', 'npx skills add Westbrook/en-reve', 'guide-skills-cmd')}
						<div class="site-callout">
							<strong>Machine-readable contracts served at root:</strong>
							<a href="/custom-elements.json"><code>custom-elements.json</code></a> ·
							<a href="/public-api.json"><code>public-api.json</code></a> ·
							<a href="/public-types.json"><code>public-types.json</code></a> ·
							<a href="/guides/contract-index.json"><code>/guides/contract-index.json</code></a>.
						</div>
					</section>
				</article>
			</div>
		`;
	}
}
