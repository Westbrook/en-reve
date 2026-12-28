import { html, nothing, type TemplateResult } from 'lit';
import { keyed } from 'lit/directives/keyed.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { acceptPropertyChange, acceptValueChange } from '../change-consumption.js';
import { sectionNames, type APIComponent, type APISection } from '../api-reference/model.js';

async function loadLazyStageElements(markup: string): Promise<void> {
	if (typeof customElements === 'undefined' || !markup) return;
	const { ensureLazyElementsForMarkup } = await import('../generated/lazy-element-map.js');
	await ensureLazyElementsForMarkup(markup);
}
import { isControlValue, readControls, type APIControlDescriptor, type APIControlValue } from '../api-example/controls.js';
import {
	COMPONENT_CATEGORIES,
	COMPONENT_COUNT,
	SITE_COMPONENTS,
	categorizeComponent,
	formatComponentTitle,
	stripTagPrefix,
} from './catalog-data.js';
import {
	buildComponentGuide,
	type ComponentBehavioralGuide,
	type ComponentScenario,
} from './component-guides.js';
import {
	buildComponentAccessibilityNotes,
	buildFrameworkSnippets,
	extractDefineImports,
	getComponentStarter,
	resolveControlsForComponent,
	type ComponentStarter,
	type FrameworkSnippetId,
} from './playground-presets.js';
import { EnSitePage, type SiteNavSection } from './shell.js';
import { compileScopedTheme } from './theme-runtime.js';

type PlaygroundTab = 'intro' | 'controls' | 'code' | 'frameworks' | 'events';
type PlaygroundSize = 'inherit' | 'small' | 'medium' | 'large';
type PlaygroundAppearance = 'auto' | 'light' | 'dark';
type RegistrationViewMode = 'register' | 'scope' | 'customize';

const REGISTRATION_VIEW_ITEMS = Object.freeze([
	{ value: 'register', label: 'Register' },
	{ value: 'scope', label: 'Scope' },
	{ value: 'customize', label: 'Customize' },
]);

interface EventLogEntry {
	readonly id: number;
	readonly time: string;
	readonly type: string;
	readonly target: string;
	readonly detail: string;
	readonly prevented: boolean;
}

interface EmbeddedComponentContract {
	readonly component: APIComponent;
	readonly controls?: readonly APIControlDescriptor[];
}

const PLAYGROUND_THEME_ITEMS = Object.freeze([
	{ value: 'default', label: 'Default' },
	{ value: 'observatory', label: 'Observatory' },
	{ value: 'sleeve', label: 'Sleeve' },
	{ value: 'vellum', label: 'Vellum' },
	{ value: 'airbnb-inspired', label: 'Airbnb' },
	{ value: 'spectrum-inspired', label: 'Spectrum' },
	{ value: 'fluent-inspired', label: 'Fluent' },
	{ value: 'shadcn-inspired', label: 'Shadcn' },
	{ value: 'radix-inspired', label: 'Radix' },
	{ value: 'holotable-inspired', label: 'Holotable' },
]);

const PLAYGROUND_APPEARANCE_ITEMS = Object.freeze([
	{ value: 'auto', label: 'Auto' },
	{ value: 'light', label: 'Light' },
	{ value: 'dark', label: 'Dark' },
]);

const PLAYGROUND_SIZE_ITEMS = Object.freeze([
	{ value: 'inherit', label: 'Inherit' },
	{ value: 'small', label: 'Small' },
	{ value: 'medium', label: 'Medium' },
	{ value: 'large', label: 'Large' },
]);

const FRAMEWORK_SEGMENT_ITEMS = Object.freeze([
	{ value: 'html', label: 'HTML / ESM' },
	{ value: 'lit', label: 'Lit' },
	{ value: 'react', label: 'React 19' },
	{ value: 'vue', label: 'Vue 3' },
	{ value: 'svelte', label: 'Svelte 5' },
	{ value: 'ai', label: 'Copy for AI' },
]);

const API_SECTION_ORDER: readonly APISection[] = [
	'attributes',
	'properties',
	'events',
	'slots',
	'cssParts',
	'cssProperties',
	'methods',
];

const TRACKED_EVENTS = [
	'en-change',
	'en-input',
	'en-action',
	'en-select',
	'en-open',
	'en-close',
	'en-remove',
	'en-sort',
	'en-page',
	'en-dismiss',
];

let cachedDocumentContract: EmbeddedComponentContract | null = null;

function readDocumentContract(): EmbeddedComponentContract | null {
	if (cachedDocumentContract) return cachedDocumentContract;
	if (typeof document === 'undefined') return null;
	const el = document.getElementById('en-component-contract');
	if (!el?.textContent) return null;
	try {
		cachedDocumentContract = JSON.parse(el.textContent) as EmbeddedComponentContract;
		return cachedDocumentContract;
	} catch {
		return null;
	}
}

function fallbackComponentFromCatalog(slug: string): APIComponent {
	const entry = SITE_COMPONENTS.find(item => item.slug === slug) ?? SITE_COMPONENTS[0];
	return {
		tagName: entry.tagName,
		className: entry.className,
		source: '',
		classImport: entry.classImport,
		definitionImport: entry.definitionImport,
		description: entry.description,
		example: null,
		sections: {
			attributes: [],
			properties: [],
			events: [],
			slots: [],
			cssParts: [],
			cssProperties: [],
			methods: [],
		},
	};
}

function escapeAttrValue(raw: string): string {
	return raw
		.replaceAll('&', '&amp;')
		.replaceAll('"', '&quot;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;');
}

/** Synchronize an edited attribute onto the primary tag in HTML markup so Live Code & Framework tabs stay in sync. */
function syncAttributeInMarkup(
	markup: string,
	tagName: string,
	attrName: string,
	value: APIControlValue | undefined,
): string {
	const openRe = new RegExp(`(<${tagName}\\b)([^>]*)(>)`, 'i');
	const match = openRe.exec(markup);
	if (!match) return markup;
	const [, prefix, rawAttrs, suffix] = match;
	const attrRe = new RegExp(`\\s+${attrName}(?:\\s*=\\s*(?:"[^"]*"|'[^']*'|[^\\s"'>]+))?`, 'gi');
	let cleaned = rawAttrs.replace(attrRe, '');
	if (value === undefined || value === false) {
		return markup.slice(0, match.index) + prefix + cleaned + suffix + markup.slice(match.index + match[0].length);
	}
	const addition = value === true ? ` ${attrName}` : ` ${attrName}="${escapeAttrValue(String(value))}"`;
	cleaned += addition;
	return markup.slice(0, match.index) + prefix + cleaned + suffix + markup.slice(match.index + match[0].length);
}

/** Validate balanced braces and disallow </style> breakouts before wrapping user CSS in @scope. */
function validateScopedCss(css: string): { ok: true; scoped: string } | { ok: false; error: string } {
	if (/<\s*\/\s*style/i.test(css)) {
		return { ok: false, error: 'Scoped CSS cannot contain a closing </style> tag.' };
	}
	let depth = 0;
	let inSingle = false;
	let inDouble = false;
	let inComment = false;
	for (let i = 0; i < css.length; i++) {
		const ch = css[i];
		const next = css[i + 1];
		if (inComment) {
			if (ch === '*' && next === '/') {
				inComment = false;
				i++;
			}
			continue;
		}
		if (!inSingle && !inDouble && ch === '/' && next === '*') {
			inComment = true;
			i++;
			continue;
		}
		if (!inDouble && ch === "'" && css[i - 1] !== '\\') {
			inSingle = !inSingle;
			continue;
		}
		if (!inSingle && ch === '"' && css[i - 1] !== '\\') {
			inDouble = !inDouble;
			continue;
		}
		if (inSingle || inDouble) continue;
		if (ch === '{') depth++;
		else if (ch === '}') {
			depth--;
			if (depth < 0) {
				return { ok: false, error: 'Unbalanced closing "}" in scoped CSS.' };
			}
		}
	}
	if (depth !== 0) {
		return { ok: false, error: 'Unbalanced "{" in scoped CSS.' };
	}
	return {
		ok: true,
		scoped: `@scope (.pg-stage-canvas) {\n:scope {\n${css}\n}\n}`,
	};
}

export interface PlaygroundRunInput {
	html?: string;
	css?: string;
	js?: string;
}

export interface PlaygroundRunResult {
	ok: boolean;
	error?: string;
	logs: string[];
	renderedTags: string[];
}

export class SiteComponentPageApp extends EnSitePage {
	static properties = {
		component: { type: String },
	};

	protected readonly activeSection: SiteNavSection = 'components';
	declare component: string;

	// Server-injected or document-embedded CEM contract
	private injectedComponent?: APIComponent;
	private injectedControls?: readonly APIControlDescriptor[];

	// Sidebar filter & responsive mobile drawer
	private sidebarQuery = '';
	private sidebarDrawerOpen = false;

	// Playground toolbar state
	private pgTheme = 'default';
	private pgThemeName = '';
	private pgAppearance: PlaygroundAppearance = 'auto';
	private pgSize: PlaygroundSize = 'inherit';
	private pgDir: 'ltr' | 'rtl' = 'ltr';
	private pgReducedMotion = false;
	private pgForcedColors = false;

	// Playground workbench tabs & code state
	private activeTab: PlaygroundTab = 'intro';
	private regViewMode: RegistrationViewMode = 'register';
	private activeFramework: FrameworkSnippetId = 'html';
	private initializedSlug = '';
	private starter!: ComponentStarter;
	private guide!: ComponentBehavioralGuide;
	private controls: readonly APIControlDescriptor[] = [];
	private controlValues: Record<string, APIControlValue> = {};
	private stageHtml = '';
	private stageCss = '';
	private stageJs = '';
	private editorHtml = '';
	private editorCss = '';
	private editorJs = '';
	private stageRevision = 0;
	private codeError = '';
	private codeStatus = '';

	// Event log & cancelable transaction testing
	private eventLog: EventLogEntry[] = [];
	private eventSeq = 0;
	private vetoChanges = false;

	// Scoped style elements & listener lifecycle
	private stageThemeStyleEl?: HTMLStyleElement;
	private stageCustomStyleEl?: HTMLStyleElement;
	private stageAbort?: AbortController;
	private globalThemeSyncHandler = () => {
		if (this.pgTheme === 'default' && this.themeController.state.theme !== 'default') {
			void this.applyPlaygroundTheme('default');
		}
	};

	constructor(
		initialSlug?: string,
		ssrComponent?: APIComponent,
		ssrControls?: readonly APIControlDescriptor[],
	) {
		super();
		this.component = initialSlug ?? '';
		this.injectedComponent = ssrComponent;
		this.injectedControls = ssrControls;
	}

	private activeSlug(): string {
		const raw = this.component
			|| this.getAttribute('component')
			|| (typeof document !== 'undefined' ? document.body?.dataset?.componentSlug : '')
			|| 'button';
		return stripTagPrefix(raw);
	}

	private resolveActiveContract(): { comp: APIComponent; precomputed?: readonly APIControlDescriptor[] } {
		const slug = this.activeSlug();
		if (this.injectedComponent && stripTagPrefix(this.injectedComponent.tagName) === slug) {
			return { comp: this.injectedComponent, precomputed: this.injectedControls };
		}
		const docContract = readDocumentContract();
		if (docContract?.component && stripTagPrefix(docContract.component.tagName) === slug) {
			return { comp: docContract.component, precomputed: docContract.controls };
		}
		if (this.injectedComponent) {
			return { comp: this.injectedComponent, precomputed: this.injectedControls };
		}
		if (docContract?.component) {
			return { comp: docContract.component, precomputed: docContract.controls };
		}
		return { comp: fallbackComponentFromCatalog(slug) };
	}

	private activeComponent(): APIComponent {
		return this.resolveActiveContract().comp;
	}

	private ensureInitialized() {
		const { comp, precomputed } = this.resolveActiveContract();
		const slug = stripTagPrefix(comp.tagName);
		if (this.initializedSlug === slug) return;
		this.initializedSlug = slug;
		this.starter = getComponentStarter(comp);
		this.guide = buildComponentGuide(comp, this.starter);
		this.controls = resolveControlsForComponent(comp, precomputed);
		this.controlValues = {};
		this.stageHtml = this.starter.html;
		this.stageCss = this.starter.css;
		this.stageJs = this.starter.js;
		this.editorHtml = this.starter.html;
		this.editorCss = this.starter.css;
		this.editorJs = this.starter.js;
		this.codeError = '';
		this.codeStatus = '';
		this.eventLog = [];
	}

	disconnectedCallback() {
		if (typeof window !== 'undefined') {
			window.removeEventListener('en-site-theme-change', this.globalThemeSyncHandler);
		}
		this.stageAbort?.abort();
		this.stageThemeStyleEl?.remove();
		this.stageThemeStyleEl = undefined;
		this.stageCustomStyleEl?.remove();
		this.stageCustomStyleEl = undefined;
		super.disconnectedCallback();
	}

	protected onClientReady() {
		this.ensureInitialized();
		if (typeof window !== 'undefined') {
			window.addEventListener('en-site-theme-change', this.globalThemeSyncHandler);
		}
		if (this.themeController.state.theme !== 'default') {
			void this.applyPlaygroundTheme(this.pgTheme);
		}
		void this.mountStageRuntime();
	}

	private async applyPlaygroundTheme(themeId: string) {
		this.pgTheme = themeId;
		this.requestUpdate();
		if (typeof document === 'undefined') return;
		if (themeId === 'default' && this.themeController.state.theme === 'default') {
			this.stageThemeStyleEl?.remove();
			this.stageThemeStyleEl = undefined;
			this.pgThemeName = '';
			this.requestUpdate();
			return;
		}
		const compiled = await compileScopedTheme(themeId, '.pg-stage-scope');
		if (!this.isConnected || this.pgTheme !== themeId) return;
		if (!this.stageThemeStyleEl) {
			this.stageThemeStyleEl = document.createElement('style');
			this.stageThemeStyleEl.id = 'en-pg-stage-theme';
			document.head.append(this.stageThemeStyleEl);
		}
		this.pgThemeName = compiled.themeName;
		this.stageThemeStyleEl.textContent = compiled.css;
		this.requestUpdate();
	}

	private syncCustomStyle(): string {
		if (typeof document === 'undefined') return '';
		const trimmed = this.stageCss.trim();
		if (!trimmed) {
			this.stageCustomStyleEl?.remove();
			this.stageCustomStyleEl = undefined;
			return '';
		}
		const validated = validateScopedCss(trimmed);
		if (!validated.ok) {
			this.stageCustomStyleEl?.remove();
			this.stageCustomStyleEl = undefined;
			return validated.error;
		}
		if (!this.stageCustomStyleEl) {
			this.stageCustomStyleEl = document.createElement('style');
			this.stageCustomStyleEl.id = 'en-pg-custom-css';
			document.head.append(this.stageCustomStyleEl);
		}
		this.stageCustomStyleEl.textContent = validated.scoped;
		return '';
	}

	private stageElement(): HTMLElement | null {
		return this.querySelector<HTMLElement>('.pg-stage-canvas');
	}

	private targetElement(): HTMLElement | null {
		const canvas = this.stageElement();
		if (!canvas) return null;
		const comp = this.activeComponent();
		return canvas.querySelector<HTMLElement>(this.starter.targetSelector)
			?? canvas.querySelector<HTMLElement>(comp.tagName)
			?? (canvas.firstElementChild as HTMLElement | null);
	}

	private attachStageEventListeners(canvas: HTMLElement) {
		this.stageAbort?.abort();
		this.stageAbort = new AbortController();
		const { signal } = this.stageAbort;

		for (const type of TRACKED_EVENTS) {
			canvas.addEventListener(type, (event: Event) => {
				let prevented = event.defaultPrevented;
				if (type === 'en-change' && this.vetoChanges && event.cancelable) {
					event.preventDefault();
					prevented = true;
				}
				const target = event.target instanceof HTMLElement ? event.target.tagName.toLowerCase() : 'unknown';
				const detail = 'detail' in event ? safeSerialize((event as CustomEvent).detail) : '';
				const now = new Date();
				const time = now.toTimeString().slice(0, 8);
				this.eventLog = [
					{ id: ++this.eventSeq, time, type, target, detail, prevented },
					...this.eventLog,
				].slice(0, 40);
				this.readBackTargetControls();
				this.requestUpdate();
			}, { signal });
		}
	}

	private readBackTargetControls() {
		const target = this.targetElement();
		if (!target || !this.controls.length) return;
		const snapshot = readControls(target, this.controls);
		const next: Record<string, APIControlValue> = { ...this.controlValues };
		for (const [key, entry] of Object.entries(snapshot)) {
			if (entry.defined) next[key] = entry.value;
		}
		this.controlValues = next;
	}

	private applyStageSize() {
		const target = this.targetElement();
		if (!target) return;
		const comp = this.activeComponent();
		if (this.pgSize === 'inherit') {
			target.removeAttribute('size');
			this.stageHtml = syncAttributeInMarkup(this.stageHtml, comp.tagName, 'size', undefined);
			this.editorHtml = this.stageHtml;
		} else {
			target.setAttribute('size', this.pgSize);
			this.stageHtml = syncAttributeInMarkup(this.stageHtml, comp.tagName, 'size', this.pgSize);
			this.editorHtml = this.stageHtml;
		}
	}

	private async mountStageRuntime(): Promise<PlaygroundRunResult> {
		await loadLazyStageElements(this.stageHtml);
		await this.updateComplete;
		const canvas = this.stageElement();
		if (!canvas) return { ok: false, error: 'Playground stage is not mounted.', logs: [], renderedTags: [] };

		const cssError = this.syncCustomStyle();
		this.attachStageEventListeners(canvas);

		await Promise.resolve();
		if (this.pgSize !== 'inherit') {
			this.applyStageSize();
		}

		const logs: string[] = [];
		const logFn = (...args: unknown[]) => {
			const msg = args.map(a => (typeof a === 'string' ? a : safeSerialize(a))).join(' ');
			logs.push(msg);
			this.eventLog = [
				{
					id: ++this.eventSeq,
					time: new Date().toTimeString().slice(0, 8),
					type: 'console',
					target: 'playground',
					detail: msg,
					prevented: false,
				},
				...this.eventLog,
			].slice(0, 40);
			this.requestUpdate();
		};

		let errorMessage = cssError;
		if (!errorMessage && this.stageJs.trim()) {
			try {
				const fn = new Function('stage', 'log', this.stageJs);
				fn(canvas, logFn);
			} catch (err) {
				errorMessage = err instanceof Error ? err.message : String(err);
			}
		}

		this.codeError = errorMessage;
		this.readBackTargetControls();
		this.requestUpdate();

		const renderedTags = [...new Set([...canvas.querySelectorAll('*')].map(el => el.tagName.toLowerCase()).filter(t => t.startsWith('en-')))].sort();
		return {
			ok: !errorMessage,
			...(errorMessage ? { error: errorMessage } : {}),
			logs,
			renderedTags,
		};
	}

	/** Public entrypoint used by the Live Code editor, scenario loader, and Milestone 3 WebMCP run_playground_code tool. */
	public async runPlaygroundCode(input: PlaygroundRunInput): Promise<PlaygroundRunResult> {
		if (typeof input.html === 'string') {
			this.editorHtml = input.html;
			this.stageHtml = input.html;
		}
		if (typeof input.css === 'string') {
			this.editorCss = input.css;
			this.stageCss = input.css;
		}
		if (typeof input.js === 'string') {
			this.editorJs = input.js;
			this.stageJs = input.js;
		}
		this.stageRevision++;
		this.codeError = '';
		this.codeStatus = 'Running…';
		this.requestUpdate();

		const result = await this.mountStageRuntime();
		this.codeStatus = result.ok
			? `Applied (${result.renderedTags.length} En Reve tag${result.renderedTags.length === 1 ? '' : 's'} active)`
			: 'Execution error';
		this.requestUpdate();
		return result;
	}

	private async loadScenarioInPlayground(scenario: ComponentScenario) {
		await this.runPlaygroundCode({
			html: scenario.html,
			css: scenario.css,
			js: scenario.js,
		});
		this.codeStatus = `Loaded example: ${scenario.title}`;
		this.requestUpdate();
		this.querySelector('#component-playground')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
	}

	private async resetPlayground() {
		this.pgTheme = 'default';
		this.pgAppearance = 'auto';
		this.pgSize = 'inherit';
		this.pgDir = 'ltr';
		this.pgReducedMotion = false;
		this.pgForcedColors = false;
		this.vetoChanges = false;
		this.controlValues = {};
		this.eventLog = [];
		await this.applyPlaygroundTheme('default');
		await this.runPlaygroundCode({
			html: this.starter.html,
			css: this.starter.css,
			js: this.starter.js,
		});
		this.codeStatus = 'Reset to starter example';
		this.requestUpdate();
	}

	private clearControlValue(control: APIControlDescriptor) {
		const next = { ...this.controlValues };
		delete next[control.property];
		this.controlValues = next;
		const target = this.targetElement();
		if (target && control.attribute) {
			target.removeAttribute(control.attribute);
		}
		if (control.attribute) {
			const comp = this.activeComponent();
			this.stageHtml = syncAttributeInMarkup(this.stageHtml, comp.tagName, control.attribute, undefined);
			this.editorHtml = this.stageHtml;
		}
		this.requestUpdate();
	}

	private updateControl(control: APIControlDescriptor, rawValue: APIControlValue) {
		if (!isControlValue(rawValue)) return;
		this.controlValues = { ...this.controlValues, [control.property]: rawValue };
		const target = this.targetElement();
		if (target) {
			try {
				(target as unknown as Record<string, unknown>)[control.property] = rawValue;
			} catch {
				if (control.attribute) {
					if (typeof rawValue === 'boolean') {
						if (rawValue) target.setAttribute(control.attribute, '');
						else target.removeAttribute(control.attribute);
					} else {
						target.setAttribute(control.attribute, String(rawValue));
					}
				}
			}
		}
		if (control.attribute) {
			const comp = this.activeComponent();
			this.stageHtml = syncAttributeInMarkup(this.stageHtml, comp.tagName, control.attribute, rawValue);
			this.editorHtml = this.stageHtml;
		}
		this.requestUpdate();
	}

	private renderSidebarList(activeSlug: string): TemplateResult {
		const q = this.sidebarQuery.trim().toLowerCase();
		return html`
			<nav class="comp-sidebar-nav" aria-label="Component directory">
				${COMPONENT_CATEGORIES.map(cat => {
					const items = q
						? cat.items.filter(item =>
							item.displayName.toLowerCase().includes(q)
							|| item.slug.includes(q)
							|| item.tagName.includes(q))
						: cat.items;
					if (!items.length) return nothing;
					return html`
						<div class="comp-sidebar-group">
							<p class="comp-sidebar-group-title">${cat.name}</p>
							${items.map(item => html`
								<a
									href=${this.href(item.href)}
									aria-current=${item.slug === activeSlug ? 'page' : nothing}
								>${item.displayName}</a>
							`)}
						</div>
					`;
				})}
			</nav>
		`;
	}

	private renderSidebar(activeSlug: string): TemplateResult {
		return html`
			<aside class="comp-sidebar-desktop" aria-label="Components sidebar">
				<div class="comp-sidebar-inner">
					<div class="comp-sidebar-head">
						<a class="comp-sidebar-all" href=${this.href('/components/')}>← All ${COMPONENT_COUNT} components</a>
						<en-search-input
							id="comp-sidebar-filter"
							label="Filter sidebar"
							size="small"
							placeholder="Filter elements…"
							@en-input=${(event: CustomEvent<{ value?: string }>) => {
								this.sidebarQuery = event.detail?.value ?? '';
								this.requestUpdate();
							}}
						></en-search-input>
					</div>
					${this.renderSidebarList(activeSlug)}
				</div>
			</aside>

			<div class="comp-sidebar-mobile-bar">
				<en-button
					id="comp-sidebar-drawer-btn"
					variant="secondary"
					size="small"
					@click=${() => {
						this.sidebarDrawerOpen = true;
						this.requestUpdate();
					}}
				>Browse ${COMPONENT_COUNT} components</en-button>
				<a class="comp-sidebar-all" href=${this.href('/components/')}>Directory →</a>
			</div>
		`;
	}

	private renderSidebarDrawer(activeSlug: string): TemplateResult {
		return html`
			<en-drawer
				id="comp-sidebar-drawer"
				for="comp-sidebar-drawer-btn"
				placement="start"
				label="Component directory"
				?open=${this.sidebarDrawerOpen}
				@en-change=${(event: CustomEvent<{ proposed: boolean }>) => {
					acceptPropertyChange<boolean>(event, 'open', open => {
						this.sidebarDrawerOpen = open;
						this.requestUpdate();
						return this.sidebarDrawerOpen;
					});
				}}
			>
				${this.sidebarDrawerOpen
					? html`
						<div class="comp-sidebar-inner">
							<div class="comp-sidebar-head">
								<a class="comp-sidebar-all" href=${this.href('/components/')}>← All ${COMPONENT_COUNT} components</a>
								<en-search-input
									id="comp-drawer-filter"
									label="Filter components"
									size="small"
									placeholder="Filter elements…"
									@en-input=${(event: CustomEvent<{ value?: string }>) => {
										this.sidebarQuery = event.detail?.value ?? '';
										this.requestUpdate();
									}}
								></en-search-input>
							</div>
							${this.renderSidebarList(activeSlug)}
						</div>
					`
					: nothing}
			</en-drawer>
		`;
	}

	private renderPlayground(comp: APIComponent): TemplateResult {
		const snippets = buildFrameworkSnippets(comp, {
			htmlMarkup: this.stageHtml,
			jsMarkup: this.stageJs,
			props: this.controlValues,
			size: this.pgSize,
			theme: this.pgTheme,
		});
		const currentSnippet = snippets.find(s => s.id === this.activeFramework) ?? snippets[0];
		const stageClass = [
			'pg-stage',
			'pg-stage-scope',
			this.pgForcedColors ? 'a11y-forced-preview' : '',
			this.pgReducedMotion ? 'a11y-reduced-motion' : '',
		].filter(Boolean).join(' ');

		return html`
			<section id="component-playground" class="pg-shell" aria-labelledby="pg-heading">
				<div class="pg-toolbar" role="toolbar" aria-label="Playground environment controls">
					<div class="pg-toolbar-pickers">
						<en-select
							id="pg-theme-select"
							class="site-compact-select"
							size="small"
							label="Preview theme"
							.items=${PLAYGROUND_THEME_ITEMS}
							.value=${this.pgTheme}
							@en-change=${(event: CustomEvent<{ proposed: string }>) => {
								acceptValueChange<string>(event, value => {
									void this.applyPlaygroundTheme(value);
									return value;
								});
							}}
						></en-select>

						<en-select
							id="pg-appearance-select"
							class="site-compact-select"
							size="small"
							label="Preview color scheme"
							.items=${PLAYGROUND_APPEARANCE_ITEMS}
							.value=${this.pgAppearance}
							@en-change=${(event: CustomEvent<{ proposed: string }>) => {
								acceptValueChange<string>(event, value => {
									this.pgAppearance = value as PlaygroundAppearance;
									this.requestUpdate();
									return value;
								});
							}}
						></en-select>

						<en-select
							id="pg-size-select"
							class="site-compact-select"
							size="small"
							label="Preview size"
							.items=${PLAYGROUND_SIZE_ITEMS}
							.value=${this.pgSize}
							@en-change=${(event: CustomEvent<{ proposed: string }>) => {
								acceptValueChange<string>(event, value => {
									this.pgSize = value as PlaygroundSize;
									this.applyStageSize();
									this.requestUpdate();
									return value;
								});
							}}
						></en-select>
					</div>

					<div class="pg-toolbar-toggles">
						<button
							type="button"
							class="hero-theme-pill"
							aria-pressed=${String(this.pgDir === 'rtl')}
							@click=${() => {
								this.pgDir = this.pgDir === 'ltr' ? 'rtl' : 'ltr';
								this.requestUpdate();
							}}
						>${this.pgDir.toUpperCase()}</button>
						<button
							type="button"
							class="hero-theme-pill"
							aria-pressed=${String(this.pgReducedMotion)}
							@click=${() => {
								this.pgReducedMotion = !this.pgReducedMotion;
								this.requestUpdate();
							}}
						>Reduced motion</button>
						<button
							type="button"
							class="hero-theme-pill"
							aria-pressed=${String(this.pgForcedColors)}
							@click=${() => {
								this.pgForcedColors = !this.pgForcedColors;
								this.requestUpdate();
							}}
						>High contrast</button>
						<en-button
							size="small"
							variant="secondary"
							@click=${() => void this.resetPlayground()}
						>Reset</en-button>
					</div>
				</div>

				<div
					id="component-playground-stage"
					class=${stageClass}
					dir=${this.pgDir}
					data-en-theme=${this.pgThemeName || nothing}
					data-en-appearance=${this.pgAppearance}
					style=${this.pgAppearance === 'auto' ? '' : `color-scheme:${this.pgAppearance}`}
				>
					<h2 id="pg-heading" class="visually-hidden">Interactive playground</h2>
					${keyed(this.stageRevision, html`
						<div class="pg-stage-canvas" data-stage-rev=${String(this.stageRevision)}>
							${unsafeHTML(this.stageHtml)}
						</div>
					`)}
				</div>

				<div class="pg-workbench">
					<en-tabs
						id="pg-workbench-tabs"
						label="Playground workbench"
						.value=${this.activeTab}
						@en-change=${(event: CustomEvent<{ proposed: string }>) => {
							acceptValueChange<string>(event, next => {
								if (next === 'intro' || next === 'controls' || next === 'code' || next === 'frameworks' || next === 'events') {
									this.activeTab = next;
									this.requestUpdate();
								}
								return next;
							});
						}}
					>
						<en-tab id="pg-tab-intro" slot="tab" value="intro">Intro</en-tab>
						<en-tab id="pg-tab-controls" slot="tab" value="controls">Controls (${this.controls.length})</en-tab>
						<en-tab id="pg-tab-code" slot="tab" value="code">Live Code</en-tab>
						<en-tab id="pg-tab-frameworks" slot="tab" value="frameworks">Framework Code</en-tab>
						<en-tab id="pg-tab-events" slot="tab" value="events">Events (${this.eventLog.length})</en-tab>

						<en-tab-panel id="pg-panel-intro" slot="panel" value="intro">
							<div class="pg-panel">
								${this.renderIntroTab(comp)}
							</div>
						</en-tab-panel>
						<en-tab-panel id="pg-panel-controls" slot="panel" value="controls">
							<div class="pg-panel">
								${this.renderControlsTab(comp)}
							</div>
						</en-tab-panel>
						<en-tab-panel id="pg-panel-code" slot="panel" value="code">
							<div class="pg-panel">
								${this.renderCodeEditorTab()}
							</div>
						</en-tab-panel>
						<en-tab-panel id="pg-panel-frameworks" slot="panel" value="frameworks">
							<div class="pg-panel">
								${this.renderFrameworksTab(currentSnippet)}
							</div>
						</en-tab-panel>
						<en-tab-panel id="pg-panel-events" slot="panel" value="events">
							<div class="pg-panel">
								${this.renderEventsTab()}
							</div>
						</en-tab-panel>
					</en-tabs>
				</div>
			</section>
		`;
	}

	private renderIntroTab(comp: APIComponent): TemplateResult {
		const jumpTo = (tab: PlaygroundTab) => {
			this.activeTab = tab;
			this.requestUpdate();
		};
		return html`
			<div class="pg-intro">
				<p class="pg-empty-note">
					Explore <code>&lt;${comp.tagName}&gt;</code> above, then open a tab to adjust ${this.controls.length} ${this.controls.length === 1 ? 'property' : 'properties'}, edit markup, copy framework code, or inspect events.
				</p>
				<div class="pg-intro-actions">
					<button type="button" class="site-copy-btn" @click=${() => jumpTo('controls')}>Controls (${this.controls.length})</button>
					<button type="button" class="site-copy-btn" @click=${() => jumpTo('code')}>Live Code</button>
					<button type="button" class="site-copy-btn" @click=${() => jumpTo('frameworks')}>Framework Code</button>
					<button type="button" class="site-copy-btn" @click=${() => jumpTo('events')}>Events (${this.eventLog.length})</button>
				</div>
			</div>
		`;
	}

	private renderControlsTab(comp: APIComponent): TemplateResult {
		if (!this.controls.length) {
			return html`
				<p class="pg-empty-note">
					<code>&lt;${comp.tagName}&gt;</code> has no scalar primitive controls exposed here — open <strong>Live Code</strong> to edit slots, child elements, and CSS custom properties directly.
				</p>
			`;
		}
		return html`
			<div class="pg-controls-grid">
				${this.controls.map(control => {
					const val = this.controlValues[control.property];
					const id = `pg-ctrl-${control.property}`;
					const labelName = control.attribute ?? control.property;
					return html`
						<div class="pg-control-field">
							${control.kind === 'boolean'
								? html`
									<div class="pg-control-head">
										<span class="pg-control-kind">boolean</span>
									</div>
									<en-switch
										id=${id}
										size="small"
										label=${labelName}
										.checked=${Boolean(val)}
										@en-change=${(event: CustomEvent<{ proposed: boolean }>) => {
											acceptPropertyChange<boolean>(event, 'checked', checked => {
												this.updateControl(control, checked);
												return checked;
											});
										}}
									></en-switch>
								`
								: control.kind === 'enum' && control.options
									? html`
										<en-select
											id=${id}
											size="small"
											label=${labelName}
											.items=${control.options.map(opt => ({ value: String(opt), label: String(opt) }))}
											.value=${String(val ?? control.options[0] ?? '')}
											@en-change=${(event: CustomEvent<{ proposed: string }>) => {
												acceptValueChange<string>(event, next => {
													this.updateControl(control, next);
													return next;
												});
											}}
										></en-select>
									`
									: control.kind === 'number'
										? html`
											<div class="pg-control-head">
												<label for=${id}><code>${labelName}</code></label>
												<span class="pg-control-kind">number</span>
											</div>
											<input
												id=${id}
												class="pg-text-input"
												type="number"
												.value=${val !== undefined ? String(val) : ''}
												@input=${(event: Event) => {
													const raw = (event.currentTarget as HTMLInputElement).value;
													if (raw.trim() === '') {
														this.clearControlValue(control);
														return;
													}
													const num = Number(raw);
													if (Number.isFinite(num)) this.updateControl(control, num);
												}}
											/>
										`
										: html`
											<div class="pg-control-head">
												<label for=${id}><code>${labelName}</code></label>
												<span class="pg-control-kind">string</span>
											</div>
											<input
												id=${id}
												class="pg-text-input"
												type="text"
												.value=${val !== undefined ? String(val) : ''}
												@input=${(event: Event) => {
													this.updateControl(control, (event.currentTarget as HTMLInputElement).value);
												}}
											/>
										`}
							${control.description ? html`<p class="pg-control-desc">${control.description}</p>` : nothing}
						</div>
					`;
				})}
			</div>
		`;
	}

	private renderCodeEditorTab(): TemplateResult {
		const onKeyDown = (event: KeyboardEvent) => {
			if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
				event.preventDefault();
				void this.runPlaygroundCode({ html: this.editorHtml, css: this.editorCss, js: this.editorJs });
			}
		};
		return html`
			<div class="pg-editor-wrap">
				<div class="pg-editor-actions">
					<button
						type="button"
						class="site-cta-primary pg-run-btn"
						@click=${() => void this.runPlaygroundCode({ html: this.editorHtml, css: this.editorCss, js: this.editorJs })}
					>Run code (⌘↵)</button>
					<button
						type="button"
						class="site-copy-btn"
						@click=${() => void this.runPlaygroundCode({ html: this.starter.html, css: this.starter.css, js: this.starter.js })}
					>Reset code</button>
					<span class="pg-editor-status" role="status" aria-live="polite">
						${this.codeStatus || 'Any en-* tag entered below loads on demand from the local bundle.'}
					</span>
				</div>

				${this.codeError ? html`
					<div class="pg-editor-error" role="alert">
						<strong>Playground error:</strong> ${this.codeError}
					</div>
				` : nothing}

				<div class="pg-editor-grid">
					<div class="pg-editor-pane">
						<label class="pg-editor-label" for="pg-edit-html">HTML markup</label>
						<textarea
							id="pg-edit-html"
							class="pg-textarea"
							rows="8"
							spellcheck="false"
							.value=${this.editorHtml}
							@keydown=${onKeyDown}
							@input=${(event: Event) => {
								this.editorHtml = (event.currentTarget as HTMLTextAreaElement).value;
							}}
						></textarea>
					</div>
					<div class="pg-editor-pane">
						<label class="pg-editor-label" for="pg-edit-css">Scoped CSS (<code>@scope (.pg-stage-canvas)</code>)</label>
						<textarea
							id="pg-edit-css"
							class="pg-textarea"
							rows="4"
							spellcheck="false"
							placeholder="/* e.g. --en-color-action: #b93815; en-button::part(control) { border-style: dashed; } */"
							.value=${this.editorCss}
							@keydown=${onKeyDown}
							@input=${(event: Event) => {
								this.editorCss = (event.currentTarget as HTMLTextAreaElement).value;
							}}
						></textarea>
						<label class="pg-editor-label" for="pg-edit-js" style="margin-block-start:0.6rem">JavaScript (receives <code>stage</code>, <code>log</code>)</label>
						<textarea
							id="pg-edit-js"
							class="pg-textarea"
							rows="4"
							spellcheck="false"
							placeholder="// e.g. stage.querySelector('#demo-target')?.addEventListener('en-change', e => log(e.detail));"
							.value=${this.editorJs}
							@keydown=${onKeyDown}
							@input=${(event: Event) => {
								this.editorJs = (event.currentTarget as HTMLTextAreaElement).value;
							}}
						></textarea>
					</div>
				</div>
			</div>
		`;
	}

	private renderFrameworksTab(
		current: ReturnType<typeof buildFrameworkSnippets>[number],
	): TemplateResult {
		return html`
			<div style="display:grid;gap:0.9rem">
				<en-segmented-control
					label="Target framework or AI prompt"
					size="small"
					.items=${FRAMEWORK_SEGMENT_ITEMS}
					.value=${this.activeFramework}
					@en-change=${(event: CustomEvent<{ proposed: string }>) => {
						acceptValueChange<string>(event, next => {
							this.activeFramework = next as FrameworkSnippetId;
							this.requestUpdate();
							return next;
						});
					}}
				></en-segmented-control>
				${this.renderCodeBox(current.filename, current.code, `pg-fw-${current.id}`)}
			</div>
		`;
	}

	private renderEventsTab(): TemplateResult {
		return html`
			<div class="pg-events-wrap">
				<div class="pg-events-head">
					<en-switch
						id="pg-veto-switch"
						size="small"
						label="Veto en-change via event.preventDefault() (test transactional rollback)"
						.checked=${this.vetoChanges}
						@en-change=${(event: CustomEvent<{ proposed: boolean }>) => {
							acceptPropertyChange<boolean>(event, 'checked', checked => {
								this.vetoChanges = checked;
								this.requestUpdate();
								return checked;
							});
						}}
					></en-switch>
					<button
						type="button"
						class="site-copy-btn"
						@click=${() => {
							this.eventLog = [];
							this.requestUpdate();
						}}
					>Clear log</button>
				</div>

				${this.eventLog.length
					? html`
						<ol class="pg-event-list" aria-live="polite">
							${this.eventLog.map(entry => html`
								<li class="pg-event-item" data-prevented=${String(entry.prevented)}>
									<span class="pg-event-time">${entry.time}</span>
									<code class="pg-event-type">${entry.type}</code>
									<span class="pg-event-target">&lt;${entry.target}&gt;</span>
									${entry.prevented ? html`<span class="pg-event-veto">VETOED</span>` : nothing}
									<code class="pg-event-detail">${entry.detail || '{}'}</code>
								</li>
							`)}
						</ol>
					`
					: html`<p class="pg-empty-note">Interact with the component above to inspect live <code>en-change</code>, <code>en-input</code>, and <code>en-action</code> payloads.</p>`}
			</div>
		`;
	}

	private renderUsageSection(comp: APIComponent, guide: ComponentBehavioralGuide): TemplateResult {
		return html`
			<section id="usage-guidance" class="comp-section" aria-labelledby="comp-usage-heading">
				<div class="site-section-head">
					<div>
						<h2 id="comp-usage-heading" class="site-h2">Usage guidance</h2>
						<p>Choose <code>&lt;${comp.tagName}&gt;</code> when you need its managed state and accessibility contract, or reach for native HTML when static markup suffices.</p>
					</div>
				</div>

				<div class="site-grid-2">
					<article class="site-card">
						<h3 class="site-h3">When to use</h3>
						<ul class="comp-guide-list">
							${guide.whenToUse.map(item => html`<li>${item}</li>`)}
						</ul>
					</article>
					<article class="site-card site-card-subtle">
						<h3 class="site-h3">When not to use</h3>
						<ul class="comp-guide-list">
							${guide.whenNotToUse.map(item => html`<li>${item}</li>`)}
						</ul>
					</article>
				</div>

				${guide.nativeAlternative
					? html`
						<article class="site-card comp-native-alt">
							<div class="comp-native-alt-head">
								<div>
									<h3 class="site-h3">Lighter CSS-only option: <code>${guide.nativeAlternative.stylesheet}</code></h3>
									<p>${guide.nativeAlternative.summary}</p>
								</div>
							</div>
							${this.renderCodeBox('native-css-recipe.js', guide.nativeAlternative.code, `native-alt-${comp.tagName}`)}
						</article>
					`
					: nothing}
			</section>
		`;
	}

	private renderScenariosSection(comp: APIComponent, guide: ComponentBehavioralGuide): TemplateResult {
		return html`
			<section id="examples" class="comp-section" aria-labelledby="comp-examples-heading">
				<div class="site-section-head">
					<div>
						<h2 id="comp-examples-heading" class="site-h2">Examples &amp; customization patterns</h2>
						<p>Load any scenario directly into the interactive playground above, or copy the self-contained snippet with complete registration imports.</p>
					</div>
				</div>

				<div class="comp-scenarios-stack">
					${guide.scenarios.map(scenario => html`
						<article class="site-card comp-scenario-card">
							<div class="comp-scenario-head">
								<div>
									<h3 class="site-h3">${scenario.title}</h3>
									<p>${scenario.summary}</p>
								</div>
								<en-button
									variant="secondary"
									size="small"
									@click=${() => void this.loadScenarioInPlayground(scenario)}
								>Load in playground</en-button>
							</div>
							${this.renderSampleCodeBox(
								`${stripTagPrefix(comp.tagName)}-${scenario.id}`,
								{
									imports: scenario.imports,
									html: scenario.html,
									css: scenario.css,
									js: scenario.js,
								},
								`scen-${comp.tagName}-${scenario.id}`,
							)}
						</article>
					`)}
				</div>
			</section>
		`;
	}

	private renderAnatomySection(comp: APIComponent, guide: ComponentBehavioralGuide): TemplateResult {
		const slots = comp.sections.slots;
		const parts = comp.sections.cssParts;
		return html`
			<section id="anatomy" class="comp-section" aria-labelledby="comp-anatomy-heading">
				<div class="site-section-head">
					<div>
						<h2 id="comp-anatomy-heading" class="site-h2">Anatomy &amp; registration boundary</h2>
						<p>Explicit ownership of ARIA semantics, shadow encapsulation, and authored child definitions.</p>
					</div>
				</div>

				<div class="site-grid-2">
					<article class="site-card">
						<h3 class="site-h3">Semantic owner</h3>
						<p>${guide.anatomy.semanticOwner}</p>
						${slots.length
							? html`
								<p class="comp-meta-line">
									<strong>Slots (${slots.length}):</strong>
									${slots.map(s => html`<code>${s.name || '(default)'}</code> `)}
								</p>
							`
							: nothing}
						${parts.length
							? html`
								<p class="comp-meta-line">
									<strong>CSS Parts (${parts.length}):</strong>
									${parts.map(p => html`<code>::part(${p.name})</code> `)}
								</p>
							`
							: nothing}
					</article>
					<article class="site-card site-card-subtle">
						<h3 class="site-h3">Child registration</h3>
						<p>${guide.anatomy.childRegistration}</p>
						${guide.anatomy.authoredChildren.length
							? html`
								<div class="site-chip-list" style="margin-block-start:0.35rem">
									${guide.anatomy.authoredChildren.map(tag => {
										const childSlug = stripTagPrefix(tag);
										return html`<a class="site-chip-link" href=${this.href(`/components/${childSlug}/`)}>&lt;${tag}&gt;</a>`;
									})}
								</div>
							`
							: nothing}
					</article>
				</div>
			</section>
		`;
	}

	private renderKeyboardAndA11ySection(comp: APIComponent, guide: ComponentBehavioralGuide): TemplateResult {
		const a11yNotes = buildComponentAccessibilityNotes(comp);
		return html`
			<section id="keyboard-accessibility" class="comp-section" aria-labelledby="comp-a11y-heading">
				<div class="site-section-head">
					<div>
						<h2 id="comp-a11y-heading" class="site-h2">Keyboard &amp; accessibility contract</h2>
						<p>Automated Playwright and axe-core checks verify structural ARIA; pair with manual assistive-technology testing for application workflows.</p>
					</div>
					<a class="site-cta-secondary" href=${this.href('/accessibility/')}>Open live a11y labs →</a>
				</div>

				<div class="site-table-wrap" tabindex="0" role="region" aria-label=${`${comp.tagName} keyboard interactions`}>
					<table class="site-table">
						<caption class="visually-hidden">Keyboard interaction table for ${comp.tagName}</caption>
						<thead>
							<tr>
								<th scope="col">Key</th>
								<th scope="col">Interaction</th>
							</tr>
						</thead>
						<tbody>
							${guide.keyboard.map(row => html`
								<tr>
									<th scope="row"><code>${row.keys}</code></th>
									<td>${row.behavior}</td>
								</tr>
							`)}
						</tbody>
					</table>
				</div>

				<div class="site-grid-2">
					${a11yNotes.map(note => html`
						<article class="site-card site-card-subtle">
							<h3 class="site-h3">${note.title}</h3>
							<p>${note.detail}</p>
						</article>
					`)}
				</div>
			</section>
		`;
	}

	private renderAPITables(comp: APIComponent): TemplateResult {
		const nonEmpty = API_SECTION_ORDER.filter(section => comp.sections[section].length > 0);
		return html`
			<section id="api-reference" class="comp-section" aria-labelledby="api-ref-heading">
				<div class="site-section-head">
					<div>
						<h2 id="api-ref-heading" class="site-h2">API reference for <code>&lt;${comp.tagName}&gt;</code></h2>
						<p>Generated from <code>packages/elements/custom-elements.json</code> (class <code>${comp.className}</code>).</p>
					</div>
				</div>

				${nonEmpty.map(section => {
					const items = comp.sections[section];
					const title = sectionNames[section];
					return html`
						<div class="comp-api-group">
							<h3 class="site-h3">${title} <span class="comp-count-muted">(${items.length})</span></h3>
							<div class="site-table-wrap" tabindex="0" role="region" aria-label=${`${comp.tagName} ${title}`}>
								<table class="site-table">
									<caption class="visually-hidden">${comp.tagName} ${title}</caption>
									<thead>
										<tr>
											<th scope="col">Name</th>
											${section !== 'slots' && section !== 'cssParts' ? html`<th scope="col">Type / Signature</th>` : nothing}
											${section === 'attributes' || section === 'properties' || section === 'cssProperties' ? html`<th scope="col">Default</th>` : nothing}
											<th scope="col">Description</th>
										</tr>
									</thead>
									<tbody>
										${items.map(row => html`
											<tr>
												<th scope="row"><code>${row.name || '(default)'}</code></th>
												${section !== 'slots' && section !== 'cssParts' ? html`<td><code>${row.type ?? '—'}</code></td>` : nothing}
												${section === 'attributes' || section === 'properties' || section === 'cssProperties' ? html`<td><code>${row.default ?? '—'}</code></td>` : nothing}
												<td>
													${row.description ?? '—'}
													${row.notes.length ? html`<span class="comp-api-notes">${row.notes.join(' · ')}</span>` : nothing}
												</td>
											</tr>
										`)}
									</tbody>
								</table>
							</div>
						</div>
					`;
				})}
			</section>
		`;
	}

	protected renderPage() {
		this.ensureInitialized();
		const comp = this.activeComponent();
		const slug = stripTagPrefix(comp.tagName);
		const title = formatComponentTitle(slug);
		const category = categorizeComponent(comp.tagName);
		const related = SITE_COMPONENTS.filter(item => item.category === category && item.slug !== slug).slice(0, 8);
		const starterImports = extractDefineImports(this.starter.html, comp.tagName);
		const regImport = starterImports.map(spec => `import '${spec}';`).join('\n');

		return html`
			<div class="comp-layout">
				${this.renderSidebar(slug)}

				<article class="comp-article">
					<header class="comp-header">
						<en-breadcrumbs label="Component location" size="small">
							<a href=${this.href('/components/')}>Components</a>
							<a href=${this.href('/components/')}>${category}</a>
							<span aria-current="page">${title}</span>
						</en-breadcrumbs>

						<div class="comp-title-row">
							<h1 class="site-h1">${title}</h1>
							<code class="comp-tag-pill">&lt;${comp.tagName}&gt;</code>
						</div>
						<p class="site-lede">${comp.description || `${comp.tagName} custom element.`}</p>

						<div class="comp-install-strip">
							${(() => {
								const defName = `${slug.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase())}Definition`;
								const regTitle = this.regViewMode === 'scope'
									? 'Scoped registry'
									: this.regViewMode === 'customize'
										? 'Scoped registry (custom tag name)'
										: 'Global registration';
								const regCode = this.regViewMode === 'scope'
									? `import { createElementScope } from '@en-reve/elements/element-scope.js';\nimport { ${defName} } from '@en-reve/elements/definitions/${slug}.js';\n\nconst scope = createElementScope({ document });\nscope.register([${defName}]);`
									: this.regViewMode === 'customize'
										? `import { createElementScope } from '@en-reve/elements/element-scope.js';\nimport { ${defName} } from '@en-reve/elements/definitions/${slug}.js';\n\nconst scope = createElementScope({ document });\nscope.register([{ ...${defName}, tagName: 'my-${slug}' }]);\n// Generated child dependencies keep their canonical en-* tags.`
										: regImport;
								const copyId = `comp-reg-${this.regViewMode}`;
								return html`
									<div class="site-code-box">
										<div class="site-code-head">
											<span>${regTitle}</span>
											<div class="site-code-head-actions">
												<en-segmented-control
													class="site-sr-label-control"
													label="Registration mode"
													size="small"
													.items=${REGISTRATION_VIEW_ITEMS}
													.value=${this.regViewMode}
													@en-change=${(event: CustomEvent<{ proposed: string }>) => {
														acceptValueChange<string>(event, next => {
															if (next === 'register' || next === 'scope' || next === 'customize') {
																this.regViewMode = next;
																this.requestUpdate();
															}
															return next;
														});
													}}
												></en-segmented-control>
												<button type="button" class="site-copy-btn" @click=${() => void this.copyText(copyId, regCode)}>
													${this.copiedKey === copyId ? 'Copied' : 'Copy'}
												</button>
											</div>
										</div>
										<pre><code>${regCode}</code></pre>
									</div>
								`;
							})()}
							<div class="comp-install-links">
								<span>Class: <code>${comp.className}</code> from <code>${comp.classImport}</code></span>
								<a href=${this.href(`/legacy/api-reference.html?component=${encodeURIComponent(comp.tagName)}`)}>Legacy API view</a>
							</div>
						</div>
					</header>

					${this.renderPlayground(comp)}

					${this.renderUsageSection(comp, this.guide)}

					${this.renderScenariosSection(comp, this.guide)}

					${this.renderAnatomySection(comp, this.guide)}

					${this.renderKeyboardAndA11ySection(comp, this.guide)}

					${this.renderAPITables(comp)}

					${related.length ? html`
						<section class="comp-section" aria-labelledby="comp-related-heading">
							<h2 id="comp-related-heading" class="site-h2">More in ${category}</h2>
							<div class="site-chip-list" style="margin-block-start:0.9rem">
								${related.map(item => html`
									<a class="site-chip-link" href=${this.href(item.href)} title=${item.tagName}>${item.displayName}</a>
								`)}
							</div>
						</section>
					` : nothing}
				</article>
			</div>
			${this.renderSidebarDrawer(slug)}
		`;
	}
}

function safeSerialize(value: unknown): string {
	if (value === undefined) return '';
	try {
		return JSON.stringify(value);
	} catch {
		return String(value);
	}
}
