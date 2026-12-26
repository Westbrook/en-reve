import { LitElement, html, nothing, type TemplateResult } from 'lit';
import { hydrate } from '@lit-labs/ssr-client';
import type { CommandPaletteCommand } from '@en-reve/elements/command-palette.js';
import { acceptValueChange } from '../change-consumption.js';
import { isAppearance, type Appearance } from '../appearance.js';
import { COMPONENT_COUNT, PACKAGE_VERSION, SITE_COMPONENTS, SITE_SKILLS, SITE_THEMES, THEME_COUNT } from './catalog-data.js';
import { SiteThemeController } from './theme-runtime.js';
import type { WebMCPHostBridge, WebMCPRegistration } from './webmcp.js';

export type SiteNavSection = 'home' | 'components' | 'blocks' | 'themes' | 'agents' | 'benchmarks' | 'accessibility' | 'guides';

const HAS_PERF_READER = import.meta.env.BASE_URL === '/en-reve/';

const STATIC_SEARCH_COMMANDS: readonly CommandPaletteCommand[] = [
	{ action: '/', label: 'Home — Overview & interactive workspace', shortcut: 'Page', keywords: ['home', 'overview', 'start'] },
	{ action: '/components/', label: `Components — All ${COMPONENT_COUNT} custom elements & playgrounds`, shortcut: 'Page', keywords: ['components', 'elements', 'api', 'playground', 'catalog'] },
	{ action: '/blocks/', label: 'Blocks — Copy-pasteable multi-element workflow compositions', shortcut: 'Page', keywords: ['blocks', 'patterns', 'recipes', 'forms', 'toolbar', 'dialog'] },
	{ action: '/themes/', label: `Themes — All ${THEME_COUNT} compiled themes & 3-tier theming guide`, shortcut: 'Page', keywords: ['themes', 'observatory', 'sleeve', 'swiss-grid', 'terminal', 'high-contrast'] },
	{ action: '/themes/studio/', label: 'Theme Studio — Live token editor & CSS/JSON export', shortcut: 'Page', keywords: ['studio', 'editor', 'tokens', 'customize', 'export'] },
	{ action: '/agents/', label: 'Agents & WebMCP — 7 skills, /llms.txt, and document.modelContext tools', shortcut: 'Page', keywords: ['agents', 'llm', 'skills', 'webmcp', 'modelcontext', 'markdown', 'mcp'] },
	{ action: '/benchmarks/', label: 'Benchmarks — n=30 anchors & 9-system peer matrix', shortcut: 'Page', keywords: ['performance', 'lcp', 'inp', 'cls', 'bundle', 'brotli', 'speed'] },
	{ action: '/accessibility/', label: 'Accessibility — FACE, referenceTarget, dialog, RTL labs', shortcut: 'Page', keywords: ['a11y', 'aria', 'keyboard', 'screen', 'reader', 'contrast', 'motion'] },
	{ action: '/guides/', label: 'Guides & Handbook — Registration, SSR, en-change, frameworks', shortcut: 'Page', keywords: ['install', 'quickstart', 'ssr', 'react', 'vue', 'svelte', 'lit', 'tokens'] },
	...(HAS_PERF_READER
		? [{ action: '/performance/', label: 'Full Performance Report — 387-table benchmark reader', shortcut: 'Page', keywords: ['results', 'raw', 'tables', 'reader', 'evidence'] }]
		: []),
	{ action: '/legacy/', label: 'Legacy Sticker Sheet — 69-specimen engineering review', shortcut: 'Legacy', keywords: ['legacy', 'sticker', 'sheet'] },
	{ action: '/legacy/theme-studies.html', label: 'Theme Studies — Bespoke theme reference apps', shortcut: 'Legacy', keywords: ['studies', 'observatory', 'sleeve', 'airbnb', 'spectrum', 'fluent'] },
	{ action: '/legacy/theme-review.html', label: 'Legacy Theme Review — Dual-iframe candidate verification', shortcut: 'Legacy', keywords: ['review', 'candidate', 'iframe'] },
];

const SEARCH_COMMANDS: readonly CommandPaletteCommand[] = Object.freeze([
	...STATIC_SEARCH_COMMANDS,
	...SITE_COMPONENTS.map(item => ({
		action: item.href,
		label: `${item.displayName} (${item.tagName})`,
		shortcut: item.category,
		keywords: [item.tagName, item.slug, item.className, item.category, ...item.description.toLowerCase().split(/\s+/).slice(0, 12)],
	})),
	...SITE_THEMES.map(theme => ({
		action: `theme:${theme.id}`,
		label: `Apply theme: ${theme.label}`,
		shortcut: 'Theme',
		keywords: [theme.id, theme.label.toLowerCase(), theme.group, ...theme.tagline.toLowerCase().split(/\s+/).slice(0, 10)],
	})),
	...SITE_SKILLS.map(skill => ({
		action: `/agents/#skill-tab-${skill.id}`,
		label: `Skill: ${skill.id} — ${skill.name}`,
		shortcut: 'Skill',
		keywords: [skill.id, skill.name.toLowerCase(), ...skill.summary.toLowerCase().split(/\s+/).slice(0, 10)],
	})),
]);

const THEME_SELECT_ITEMS = Object.freeze(
	SITE_THEMES.map(theme => ({ value: theme.id, label: theme.label })),
);

const APPEARANCE_OPTIONS = Object.freeze([
	{ value: 'light', label: 'Light' },
	{ value: 'auto', label: 'Auto' },
	{ value: 'dark', label: 'Dark' },
]);

/**
 * Shared SSR-hydrated shell for the En Reve site pages.
 * Renders directly into light DOM so document CSS, base URL rewriting,
 * and global theme custom properties cascade cleanly without extra shadow chrome.
 */
export abstract class EnSitePage extends LitElement {
	protected abstract readonly activeSection: SiteNavSection;
	protected themeController = new SiteThemeController();
	protected searchOpen = false;
	protected mobileDrawerOpen = false;
	protected copiedKey = '';
	protected progressReport = false;
	private keyAbort?: AbortController;
	private copyTimer?: number;
	private webmcpReg?: WebMCPRegistration;

	/** Shared /styles/tokens.css delivers the default theme without inline duplication. */
	get previewCSS(): string {
		return '';
	}

	protected createWebMCPBridge(): WebMCPHostBridge {
		const maybePg = this as unknown as {
			runPlaygroundCode?: WebMCPHostBridge['runPlaygroundCode'];
		};
		return {
			applyTheme: async (themeId: string, appearance: Appearance) => {
				await this.themeController.apply(themeId, appearance, () => this.requestUpdate());
				return {
					theme: this.themeController.state.theme,
					appearance: this.themeController.state.appearance,
				};
			},
			getThemeState: () => ({
				theme: this.themeController.state.theme,
				appearance: this.themeController.state.appearance,
			}),
			...(typeof maybePg.runPlaygroundCode === 'function'
				? { runPlaygroundCode: maybePg.runPlaygroundCode.bind(this) }
				: {}),
		};
	}

	protected createRenderRoot() {
		if (this.hasAttribute('data-ssr')) {
			hydrate(this.render(), this, { host: this });
			this.removeAttribute('data-ssr');
		}
		return this;
	}

	connectedCallback() {
		super.connectedCallback();
		if (this.hasUpdated) this.connectShell();
	}

	disconnectedCallback() {
		this.keyAbort?.abort();
		this.webmcpReg?.dispose();
		this.webmcpReg = undefined;
		this.themeController.disconnect();
		if (this.copyTimer !== undefined) clearTimeout(this.copyTimer);
		super.disconnectedCallback();
	}

	protected firstUpdated() {
		this.connectShell();
		this.onClientReady();
	}

	protected updated() {
		this.themeController.refresh();
	}

	/** Subclasses override to initialize client-only interactive demos after hydration. */
	protected onClientReady() {}

	private connectShell() {
		if (typeof window === 'undefined') return;
		this.progressReport = new URLSearchParams(location.search).has('progress-report');
		this.themeController.connect(this, () => this.requestUpdate());
		this.keyAbort?.abort();
		this.keyAbort = new AbortController();
		window.addEventListener('keydown', (event: KeyboardEvent) => {
			if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
				event.preventDefault();
				this.openSearch();
			}
		}, { signal: this.keyAbort.signal });

		// Feature-gated WebMCP: load webmcp.js only when document.modelContext is present!
		if (!this.webmcpReg && typeof document !== 'undefined') {
			const candidate = (document as Document & {
				modelContext?: { registerTool?: unknown; waitForToolsUntil?(promise: Promise<unknown>): void };
			}).modelContext;
			if (candidate && typeof candidate.registerTool === 'function') {
				const ready = import('./webmcp.js').then(({ registerSiteWebMCP }) => {
					if (!this.isConnected) return;
					this.webmcpReg = registerSiteWebMCP(this.createWebMCPBridge());
					this.requestUpdate();
				});
				candidate.waitForToolsUntil?.(ready);
			}
		}
	}

	protected get hasPerformanceReader(): boolean {
		return HAS_PERF_READER;
	}

	protected get webMCPNativeSupported(): boolean {
		return Boolean(this.webmcpReg?.nativeSupported);
	}

	protected href(path: string): string {
		if (!this.progressReport) return path;
		const [beforeHash, hash] = path.split('#');
		const joined = beforeHash + (beforeHash.includes('?') ? '&progress-report' : '?progress-report');
		return hash ? `${joined}#${hash}` : joined;
	}

	protected openSearch() {
		this.searchOpen = true;
		this.requestUpdate();
	}

	protected async copyText(key: string, value: string) {
		try {
			await navigator.clipboard.writeText(value);
			this.copiedKey = key;
			this.requestUpdate();
			if (this.copyTimer !== undefined) clearTimeout(this.copyTimer);
			this.copyTimer = window.setTimeout(() => {
				this.copiedKey = '';
				this.requestUpdate();
			}, 1800);
		} catch {
			this.copiedKey = '';
		}
	}

	private onThemeChange = (event: CustomEvent<{ proposed: string }>) => {
		acceptValueChange<string>(event, themeId => {
			void this.themeController.apply(themeId, this.themeController.state.appearance, () => this.requestUpdate());
			return themeId;
		});
	};

	private onAppearanceChange = (event: CustomEvent<{ proposed: string }>) => {
		acceptValueChange<string>(event, value => {
			if (isAppearance(value)) {
				void this.themeController.apply(this.themeController.state.theme, value, () => this.requestUpdate());
			}
			return value;
		});
	};

	private onCommandPaletteAction = (event: CustomEvent<{ action: string }>) => {
		const action = event.detail?.action;
		if (!action) return;
		if (action.startsWith('theme:')) {
			const themeId = action.slice('theme:'.length);
			this.searchOpen = false;
			void this.themeController.apply(themeId, this.themeController.state.appearance, () => this.requestUpdate());
			return;
		}
		const targetHref = action.startsWith('/guides/#agents-') ? '/guides/#agents' : action;
		this.searchOpen = false;
		this.requestUpdate();
		if (typeof window !== 'undefined') {
			window.location.assign(this.href(targetHref));
		}
	};

	protected renderCodeBox(title: string, code: string, copyId: string): TemplateResult {
		return html`
			<div class="site-code-box">
				<div class="site-code-head">
					<span>${title}</span>
					<button type="button" class="site-copy-btn" @click=${() => void this.copyText(copyId, code)}>
						${this.copiedKey === copyId ? 'Copied' : 'Copy'}
					</button>
				</div>
				<pre tabindex="0" aria-label=${`${title} code example`}><code>${code}</code></pre>
			</div>
		`;
	}

	protected abstract renderPage(): TemplateResult;

	render() {
		const activeTheme = this.themeController.state.theme;
		const activeAppearance: Appearance = this.themeController.state.appearance;

		return html`
			<a class="site-skip" href="#main-content">Skip to content</a>
			<header class="site-topbar">
				<div class="site-topbar-inner">
					<a class="site-brand" href=${this.href('/')} aria-label="En Reve home">
						<span class="site-brand-mark" aria-hidden="true">en</span>
						<span>en-reve</span>
					</a>
					<nav class="site-nav" aria-label="Primary navigation">
						<a href=${this.href('/components/')} aria-current=${this.activeSection === 'components' ? 'page' : nothing}>Components</a>
						<a href=${this.href('/blocks/')} aria-current=${this.activeSection === 'blocks' ? 'page' : nothing}>Blocks</a>
						<a href=${this.href('/themes/')} aria-current=${this.activeSection === 'themes' ? 'page' : nothing}>Themes</a>
						<a href=${this.href('/agents/')} aria-current=${this.activeSection === 'agents' ? 'page' : nothing}>Agents</a>
						<a href=${this.href('/benchmarks/')} aria-current=${this.activeSection === 'benchmarks' ? 'page' : nothing}>Benchmarks</a>
						<a href=${this.href('/accessibility/')} aria-current=${this.activeSection === 'accessibility' ? 'page' : nothing}>Accessibility</a>
						<a href=${this.href('/guides/')} aria-current=${this.activeSection === 'guides' ? 'page' : nothing}>Guides</a>
						<a class="site-nav-legacy" href=${this.href('/legacy/')}>Legacy</a>
					</nav>
					<div class="site-topbar-tools">
						<button
							id="site-search-trigger"
							type="button"
							class="site-search-trigger"
							@click=${() => this.openSearch()}
							aria-label="Search components, themes, and guides"
						>
							<span>Search</span>
							<kbd class="site-kbd">⌘K</kbd>
						</button>
						<div class="site-theme-picker">
							<en-select
								id="site-global-theme"
								class="site-compact-select"
								size="small"
								label="Site theme"
								.value=${activeTheme}
								.items=${THEME_SELECT_ITEMS}
								@en-change=${this.onThemeChange}
							></en-select>
							<en-select
								id="site-global-appearance"
								class="site-compact-select"
								size="small"
								label="Color scheme"
								.value=${activeAppearance}
								.items=${APPEARANCE_OPTIONS}
								@en-change=${this.onAppearanceChange}
							></en-select>
						</div>
						<en-button
							id="site-mobile-menu-btn"
							class="site-mobile-menu-trigger"
							variant="secondary"
							size="small"
							@click=${() => {
								this.mobileDrawerOpen = true;
								this.requestUpdate();
							}}
						>Menu</en-button>
					</div>
				</div>
			</header>

			<en-drawer
				id="site-mobile-drawer"
				for="site-mobile-menu-btn"
				placement="end"
				label="Navigation and appearance"
				?open=${this.mobileDrawerOpen}
				@en-change=${(event: CustomEvent<{ proposed: boolean }>) => {
					acceptValueChange<boolean>(event, open => {
						this.mobileDrawerOpen = open;
						this.requestUpdate();
						return this.mobileDrawerOpen;
					});
				}}
			>
				<div class="site-drawer-stack">
					<en-navigation label="Mobile site sections" layout="sidebar">
						<a href=${this.href('/')} aria-current=${this.activeSection === 'home' ? 'page' : nothing}>Home</a>
						<a href=${this.href('/components/')} aria-current=${this.activeSection === 'components' ? 'page' : nothing}>Components (${COMPONENT_COUNT})</a>
						<a href=${this.href('/blocks/')} aria-current=${this.activeSection === 'blocks' ? 'page' : nothing}>Pattern Blocks</a>
						<a href=${this.href('/themes/')} aria-current=${this.activeSection === 'themes' ? 'page' : nothing}>Themes (${THEME_COUNT})</a>
						<a href=${this.href('/themes/studio/')}>Theme Studio</a>
						<a href=${this.href('/agents/')} aria-current=${this.activeSection === 'agents' ? 'page' : nothing}>Agents &amp; WebMCP</a>
						<a href=${this.href('/benchmarks/')} aria-current=${this.activeSection === 'benchmarks' ? 'page' : nothing}>Benchmarks</a>
						<a href=${this.href('/accessibility/')} aria-current=${this.activeSection === 'accessibility' ? 'page' : nothing}>Accessibility</a>
						<a href=${this.href('/guides/')} aria-current=${this.activeSection === 'guides' ? 'page' : nothing}>Guides</a>
						<a href=${this.href('/legacy/')}>Legacy Sticker Sheet</a>
					</en-navigation>
					<div class="site-drawer-pickers">
						<en-select
							id="site-drawer-theme"
							size="small"
							label="Site theme"
							.value=${activeTheme}
							.items=${THEME_SELECT_ITEMS}
							@en-change=${this.onThemeChange}
						></en-select>
						<en-select
							id="site-drawer-appearance"
							size="small"
							label="Color scheme"
							.value=${activeAppearance}
							.items=${APPEARANCE_OPTIONS}
							@en-change=${this.onAppearanceChange}
						></en-select>
					</div>
				</div>
			</en-drawer>

			<main id="main-content" class="site-main" tabindex="-1">
				${this.renderPage()}
			</main>

			<footer class="site-footer-band">
				<div class="site-footer-inner">
					<div>
						<a class="site-brand" href=${this.href('/')}>
							<span class="site-brand-mark" aria-hidden="true">en</span>
							<span>en-reve</span>
						</a>
						<p class="site-footer-meta">
							${COMPONENT_COUNT} Lit and Signals custom elements (${PACKAGE_VERSION}). Explicit registration, zero-CLS SSR/DSD, ${THEME_COUNT} compiled themes, and WebMCP agent contracts.
						</p>
					</div>
					<div class="site-footer-col">
						<h3>Documentation</h3>
						<a href=${this.href('/components/')}>Components (${COMPONENT_COUNT})</a>
						<a href=${this.href('/blocks/')}>Pattern blocks</a>
						<a href=${this.href('/themes/')}>Themes (${THEME_COUNT})</a>
						<a href=${this.href('/themes/studio/')}>Theme Studio</a>
						<a href=${this.href('/guides/')}>Getting started</a>
						<a href=${this.href('/benchmarks/')}>Benchmarks overview</a>
						${HAS_PERF_READER ? html`<a href=${this.href('/performance/')}>Full performance report</a>` : nothing}
						<a href=${this.href('/accessibility/')}>Accessibility architecture</a>
					</div>
					<div class="site-footer-col">
						<h3>Explore &amp; Legacy</h3>
						<a href=${this.href('/legacy/theme-studies.html')}>Theme studies (${SITE_THEMES.length})</a>
						<a href=${this.href('/legacy/theme-review.html')}>Legacy Theme Review</a>
						<a href=${this.href('/legacy/api-reference.html')}>Legacy API reference</a>
						<a href=${this.href('/legacy/')}>Legacy sticker sheet</a>
					</div>
					<div class="site-footer-col">
						<h3>Agents &amp; Contracts</h3>
						<a href=${this.href('/agents/')}>Agents &amp; WebMCP hub</a>
						<a href="/llms.txt">llms.txt</a>
						<a href="/llms-full.txt">llms-full.txt</a>
						<a href="/custom-elements.json">custom-elements.json</a>
						<a href="/public-api.json">public-api.json</a>
						<a href="/guides/contract-index.json">contract-index.json</a>
					</div>
				</div>
			</footer>

			<en-command-palette
				id="site-search-palette"
				class="site-search-dialog"
				for="site-search-trigger"
				label="Search En Reve"
				search-label="Search components, themes, guides, and skills"
				placeholder="Try button, observatory, qr-code, ssr, or theme…"
				empty-text="No matching components, themes, guides, or skills."
				close-label="Close search"
				?open=${this.searchOpen}
				.commands=${SEARCH_COMMANDS}
				@en-action=${this.onCommandPaletteAction}
				@en-change=${(event: CustomEvent<{ proposed: boolean }>) => {
					acceptValueChange<boolean>(event, open => {
						this.searchOpen = open;
						this.requestUpdate();
						return this.searchOpen;
					});
				}}
			></en-command-palette>

			${this.progressReport ? html`<a class="progress-return" href="http://127.0.0.1:4177">Progress Report</a>` : nothing}
		`;
	}
}
