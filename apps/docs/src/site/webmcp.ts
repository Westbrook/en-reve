import { isAppearance, type Appearance } from '../appearance.js';
import type { APIComponent } from '../api-reference/model.js';
import { BENCHMARK_PROVENANCE, SYSTEM_BENCHMARKS } from './benchmark-data.js';
import {
	INSPIRED_THEME_COUNT,
	ORIGINAL_THEME_COUNT,
	SITE_COMPONENTS,
	SITE_SKILLS,
	SITE_THEMES,
	THEME_COUNT,
	stripTagPrefix,
} from './catalog-data.js';
import { compileScopedTheme } from './theme-runtime.js';

export interface ModelContextToolAnnotations {
	readonly readOnlyHint?: boolean;
}

export interface ModelContextToolDefinition {
	readonly name: string;
	readonly description: string;
	readonly inputSchema: Record<string, unknown>;
	readonly outputSchema?: Record<string, unknown>;
	readonly annotations?: ModelContextToolAnnotations;
	execute(input: Record<string, unknown>, client?: unknown): Promise<unknown> | unknown;
}

export interface DocumentModelContextLike {
	registerTool(
		tool: ModelContextToolDefinition,
		options?: { signal?: AbortSignal },
	): Promise<void> | void;
	waitForToolsUntil?(promise: Promise<unknown>): void;
}

export interface WebMCPHostBridge {
	applyTheme(themeId: string, appearance: Appearance): Promise<{ theme: string; appearance: Appearance }>;
	getThemeState(): { theme: string; appearance: Appearance };
	runPlaygroundCode?(input: { html?: string; css?: string; js?: string }): Promise<{
		ok: boolean;
		error?: string;
		logs: string[];
		renderedTags: string[];
	}>;
}

export interface WebMCPRegistration {
	readonly nativeSupported: boolean;
	readonly tools: readonly ModelContextToolDefinition[];
	readonly registeredNames: readonly string[];
	dispose(): void;
}

let cachedCemMap: Map<string, APIComponent> | null = null;

async function getCemMap(): Promise<Map<string, APIComponent>> {
	if (cachedCemMap) return cachedCemMap;
	const { default: reference } = await import('../generated/api-reference.js');
	cachedCemMap = new Map(reference.components.map(c => [stripTagPrefix(c.tagName), c]));
	return cachedCemMap;
}

const SKILL_KEYWORDS: Record<string, readonly string[]> = {
	'en-reve-consume': ['install', 'import', 'consume', 'slot', 'event', 'en-change', 'react', 'vue', 'svelte', 'lit', 'button', 'dialog', 'form', 'component'],
	'en-reve-theme': ['theme', 'token', 'color', 'dark', 'light', 'css', 'part', 'observatory', 'sleeve', 'swiss-grid', 'swiss', 'terminal', 'high-contrast', 'style', 'brand'],
	'en-reve-accessibility': ['a11y', 'accessibility', 'aria', 'keyboard', 'focus', 'screen reader', 'axe', 'contrast', 'wcag', 'face', 'referencetarget', 'motion', 'rtl'],
	'en-reve-app': ['app', 'application', 'workflow', 'ssr', 'hydration', 'signal', 'route', 'architecture', 'dsd'],
	'en-reve-test': ['test', 'playwright', 'spec', 'browser', 'regression', 'chromium', 'firefox', 'webkit'],
	'en-reve-component': ['author', 'library', 'new component', 'primitive', 'element', 'controller', 'cem'],
	'en-reve-document': ['doc', 'docs', 'markdown', 'llms', 'manifest', 'readme', 'example', 'metadata'],
};

function escapeRegExp(raw: string): string {
	return raw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function matchesKeyword(haystack: string, keyword: string): boolean {
	return new RegExp(`\\b${escapeRegExp(keyword)}\\b`, 'i').test(haystack);
}

/** Feature-detect Chrome 152–160 document.modelContext (never removed navigator.modelContext). */
export function getDocumentModelContext(): DocumentModelContextLike | null {
	if (typeof document === 'undefined') return null;
	const candidate = (document as Document & { modelContext?: unknown }).modelContext;
	if (!candidate || typeof candidate !== 'object') return null;
	if (typeof (candidate as DocumentModelContextLike).registerTool !== 'function') return null;
	return candidate as DocumentModelContextLike;
}

/** Build the 8 typed WebMCP tools shared by document.modelContext and the /agents/ live inspector. */
export function createSiteWebMCPTools(host: WebMCPHostBridge): readonly ModelContextToolDefinition[] {
	return [
		{
			name: 'search_components',
			description: 'Search En Reve custom elements by keyword, tag name, or category. Returns URLs omitting the en- prefix plus sibling Markdown contract paths.',
			annotations: { readOnlyHint: true },
			inputSchema: {
				type: 'object',
				properties: {
					query: { type: 'string', description: 'Optional search terms (e.g. "dialog", "qr", "input", "tabs").' },
					category: { type: 'string', description: 'Optional category name (e.g. "Actions", "Forms & Input", "Overlays & Menus").' },
					limit: { type: 'integer', minimum: 1, maximum: 100, default: 12 },
				},
			},
			outputSchema: {
				type: 'object',
				properties: {
					total: { type: 'integer' },
					components: { type: 'array', items: { type: 'object' } },
				},
				required: ['total', 'components'],
			},
			execute(input) {
				const query = String(input?.query ?? '').trim().toLowerCase();
				const category = String(input?.category ?? '').trim().toLowerCase();
				const rawLimit = input?.limit !== undefined ? Number(input.limit) : 12;
				const limit = Number.isFinite(rawLimit) ? Math.max(1, Math.min(100, Math.trunc(rawLimit))) : 12;
				const terms = query ? query.split(/\s+/) : [];
				const matches = SITE_COMPONENTS.filter(item => {
					if (category && !item.category.toLowerCase().includes(category)) return false;
					if (!terms.length) return true;
					const hay = `${item.tagName} ${item.slug} ${item.displayName} ${item.category} ${item.description}`.toLowerCase();
					return terms.every(t => hay.includes(t));
				});
				return {
					total: matches.length,
					components: matches.slice(0, limit).map(item => ({
						tagName: item.tagName,
						slug: item.slug,
						displayName: item.displayName,
						category: item.category,
						href: item.href,
						markdownHref: `/components/${item.slug}.md`,
						definitionImport: item.definitionImport,
						description: item.description,
					})),
				};
			},
		},
		{
			name: 'get_component_contract',
			description: 'Return the verified Custom Elements Manifest contract (attributes, properties, events, slots, CSS parts, custom properties, methods) for one En Reve component.',
			annotations: { readOnlyHint: true },
			inputSchema: {
				type: 'object',
				properties: {
					component: { type: 'string', description: 'Component slug or tag name (e.g. "button", "en-button", "tabs", "qr-code").' },
				},
				required: ['component'],
			},
			outputSchema: {
				type: 'object',
				properties: {
					found: { type: 'boolean' },
					error: { type: 'string' },
					contract: { type: 'object' },
				},
				required: ['found'],
			},
			async execute(input) {
				const raw = String(input?.component ?? '').trim().toLowerCase();
				const slug = stripTagPrefix(raw);
				const cemMap = await getCemMap();
				const comp = cemMap.get(slug);
				if (!comp) {
					return { found: false, error: `Unknown En Reve component "${raw}". Try search_components first.` };
				}
				return {
					found: true,
					contract: {
						tagName: comp.tagName,
						slug,
						className: comp.className,
						definitionImport: comp.definitionImport,
						classImport: comp.classImport,
						href: `/components/${slug}/`,
						markdownHref: `/components/${slug}.md`,
						description: comp.description,
						attributes: comp.sections.attributes,
						properties: comp.sections.properties,
						events: comp.sections.events,
						slots: comp.sections.slots,
						cssParts: comp.sections.cssParts,
						cssProperties: comp.sections.cssProperties,
						methods: comp.sections.methods,
					},
				};
			},
		},
		{
			name: 'list_themes',
			description: `List all ${THEME_COUNT} compiled En Reve themes (Default + ${ORIGINAL_THEME_COUNT} Originals + ${INSPIRED_THEME_COUNT} Inspired) with group classification, tagline, and studio links.`,
			annotations: { readOnlyHint: true },
			inputSchema: {
				type: 'object',
				properties: {
					group: { type: 'string', enum: ['all', 'core', 'original', 'inspired'], default: 'all' },
				},
			},
			outputSchema: {
				type: 'object',
				properties: {
					total: { type: 'integer' },
					active: { type: 'object' },
					themes: { type: 'array', items: { type: 'object' } },
				},
				required: ['total', 'active', 'themes'],
			},
			execute(input) {
				const group = String(input?.group ?? 'all');
				const items = group === 'all' ? SITE_THEMES : SITE_THEMES.filter(t => t.group === group);
				return {
					total: items.length,
					active: host.getThemeState(),
					themes: items.map(t => ({
						id: t.id,
						label: t.label,
						group: t.group,
						tagline: t.tagline,
						galleryHref: `/themes/?theme=${encodeURIComponent(t.id)}`,
						studioHref: `/themes/studio/?theme=${encodeURIComponent(t.id)}`,
					})),
				};
			},
		},
		{
			name: 'export_theme_snippet',
			description: `Export ready-to-use CSS or TypeScript integration code (with authentic preset pins and density) for any of the ${THEME_COUNT} compiled En Reve themes.`,
			annotations: { readOnlyHint: true },
			inputSchema: {
				type: 'object',
				properties: {
					themeId: { type: 'string', description: 'Theme id (e.g. "default", "observatory", "sleeve", "high-contrast", "swiss-grid", "terminal").' },
					format: { type: 'string', enum: ['css', 'ts'], default: 'ts' },
					selector: { type: 'string', default: ':root', description: 'Optional CSS selector for scoped emission.' },
				},
				required: ['themeId'],
			},
			outputSchema: {
				type: 'object',
				properties: {
					themeId: { type: 'string' },
					format: { type: 'string' },
					themeName: { type: 'string' },
					bytes: { type: 'integer' },
					error: { type: 'string' },
					code: { type: 'string' },
				},
				required: ['themeId', 'format', 'code'],
			},
			async execute(input) {
				const themeId = String(input?.themeId ?? 'default').trim();
				const format = input?.format === 'css' ? 'css' : 'ts';
				const selector = String(input?.selector ?? ':root').trim() || ':root';
				const known = SITE_THEMES.find(t => t.id === themeId);
				if (!known) {
					return { themeId, format, error: `Unknown theme "${themeId}". Call list_themes to inspect available ids.`, code: '' };
				}
				if (format === 'css') {
					const compiled = await compileScopedTheme(themeId, selector);
					return {
						themeId,
						format,
						themeName: compiled.themeName,
						bytes: compiled.css.length,
						code: compiled.css,
					};
				}
				if (themeId === 'default') {
					const snippet = [
						`import { createThemePair, emitThemePairCSS, resolveTheme } from '@en-reve/tokens';`,
						``,
						`const pair = createThemePair({`,
						`  name: ${JSON.stringify(themeId)},`,
						`  light: resolveTheme({ mode: 'light', density: 'comfortable' }),`,
						`  dark: resolveTheme({ mode: 'dark', density: 'comfortable' }),`,
						`});`,
						``,
						`export const css = emitThemePairCSS(pair, { selector: ${JSON.stringify(selector)} });`,
					].join('\n');
					return { themeId, format, themeName: themeId, bytes: snippet.length, code: snippet };
				}

				const { loadSitePreset } = await import('./theme-compiler-lazy.js');
				const preset = await loadSitePreset(themeId);
				const presentation = preset.workspace.presentation;
				const lightTheme = 'light' in presentation ? presentation.light : presentation;
				const darkTheme = 'dark' in presentation ? presentation.dark : presentation;
				const snippet = [
					`import { createThemePair, emitThemePairCSS, resolveTheme } from '@en-reve/tokens';`,
					``,
					`// Authentic resolved pins for "${known.label}" (${themeId})`,
					`// Note: For full companion ::part() rules as well, call export_theme_snippet with format: "css".`,
					`const lightPins = ${JSON.stringify(lightTheme.pins, null, 2)};`,
					`const darkPins = ${JSON.stringify(darkTheme.pins, null, 2)};`,
					``,
					`const pair = createThemePair({`,
					`  name: ${JSON.stringify(presentation.name)},`,
					`  light: resolveTheme({ mode: 'light', density: ${JSON.stringify(lightTheme.density)}, pins: lightPins }),`,
					`  dark: resolveTheme({ mode: 'dark', density: ${JSON.stringify(darkTheme.density)}, pins: darkPins }),`,
					`});`,
					``,
					`export const css = emitThemePairCSS(pair, { selector: ${JSON.stringify(selector)} });`,
				].join('\n');
				return {
					themeId,
					format,
					themeName: presentation.name,
					bytes: snippet.length,
					code: snippet,
				};
			},
		},
		{
			name: 'get_performance_benchmarks',
			description: 'Return En Reve’s promoted 2026-12-24 Linux x86_64 Chromium n=30 performance baseline and 9-system peer comparison with provenance.',
			annotations: { readOnlyHint: true },
			inputSchema: {
				type: 'object',
				properties: {
					family: { type: 'string', enum: ['all', 'web-components', 'react'], default: 'all' },
				},
			},
			outputSchema: {
				type: 'object',
				properties: {
					provenance: { type: 'object' },
					systems: { type: 'array', items: { type: 'object' } },
				},
				required: ['provenance', 'systems'],
			},
			execute(input) {
				const family = String(input?.family ?? 'all');
				const systems = family === 'all' ? SYSTEM_BENCHMARKS : SYSTEM_BENCHMARKS.filter(s => s.family === family);
				return {
					provenance: BENCHMARK_PROVENANCE,
					systems,
				};
			},
		},
		{
			name: 'get_skill_routing',
			description: 'Recommend the best En Reve agent skill(s) for a development task along with install command and Markdown URLs.',
			annotations: { readOnlyHint: true },
			inputSchema: {
				type: 'object',
				properties: {
					task: { type: 'string', description: 'Short description of the developer or agent task.' },
				},
				required: ['task'],
			},
			outputSchema: {
				type: 'object',
				properties: {
					installCommand: { type: 'string' },
					recommended: { type: 'array', items: { type: 'object' } },
				},
				required: ['installCommand', 'recommended'],
			},
			execute(input) {
				const task = String(input?.task ?? '').toLowerCase();
				const scored = SITE_SKILLS.map(skill => {
					const keys = SKILL_KEYWORDS[skill.id] ?? [];
					let score = 0;
					for (const k of keys) if (matchesKeyword(task, k)) score += 2;
					if (task.includes(skill.id)) score += 5;
					return { skill, score };
				}).sort((a, b) => b.score - a.score);
				const top = scored.filter(s => s.score > 0).slice(0, 3);
				const picks = top.length ? top : [{ skill: SITE_SKILLS[0], score: 0 }];
				return {
					installCommand: 'npx skills add Westbrook/en-reve',
					recommended: picks.map(({ skill, score }) => ({
						id: skill.id,
						name: skill.name,
						summary: skill.summary,
						useWhen: skill.useWhen,
						markdownHref: `/guides/skills/${skill.id}/SKILL.md`,
						relevanceScore: score,
					})),
				};
			},
		},
		{
			name: 'apply_preview_theme',
			description: `Switch the live En Reve documentation page to any of the ${THEME_COUNT} compiled themes and light/dark/auto appearance.`,
			annotations: { readOnlyHint: false },
			inputSchema: {
				type: 'object',
				properties: {
					themeId: { type: 'string', description: 'Theme id (e.g. "observatory", "sleeve", "high-contrast", "swiss-grid", "terminal", "default").' },
					appearance: { type: 'string', enum: ['auto', 'light', 'dark'], default: 'auto' },
				},
				required: ['themeId'],
			},
			outputSchema: {
				type: 'object',
				properties: {
					applied: { type: 'boolean' },
					error: { type: 'string' },
					theme: { type: 'string' },
					appearance: { type: 'string' },
				},
				required: ['applied', 'theme', 'appearance'],
			},
			async execute(input) {
				const themeId = String(input?.themeId ?? 'default').trim();
				const rawAppearance = String(input?.appearance ?? host.getThemeState().appearance);
				const appearance: Appearance = isAppearance(rawAppearance) ? rawAppearance : 'auto';
				if (!SITE_THEMES.some(t => t.id === themeId)) {
					return { applied: false, error: `Unknown theme "${themeId}".`, ...host.getThemeState() };
				}
				const result = await host.applyTheme(themeId, appearance);
				return { applied: true, ...result };
			},
		},
		{
			name: 'run_playground_code',
			description: 'Execute sandboxed HTML, CSS, and JS inside the active /components/<slug>/ live playground stage and return rendered En Reve tags and console logs.',
			annotations: { readOnlyHint: false },
			inputSchema: {
				type: 'object',
				properties: {
					html: { type: 'string', description: 'HTML markup to render inside the component playground stage.' },
					css: { type: 'string', description: 'Optional scoped CSS rules.' },
					js: { type: 'string', description: 'Optional JS run against (stage, log) inside the sandbox.' },
				},
			},
			outputSchema: {
				type: 'object',
				properties: {
					ok: { type: 'boolean' },
					error: { type: 'string' },
					logs: { type: 'array', items: { type: 'string' } },
					renderedTags: { type: 'array', items: { type: 'string' } },
				},
				required: ['ok', 'logs', 'renderedTags'],
			},
			async execute(input) {
				if (!host.runPlaygroundCode) {
					return {
						ok: false,
						error: 'No active component playground on this route. Open a /components/<slug>/ page (for example /components/button/) to run live playground code.',
						logs: [],
						renderedTags: [],
					};
				}
				return host.runPlaygroundCode({
					html: typeof input?.html === 'string' ? input.html : undefined,
					css: typeof input?.css === 'string' ? input.css : undefined,
					js: typeof input?.js === 'string' ? input.js : undefined,
				});
			},
		},
	];
}

/**
 * Register all 8 En Reve site tools on `document.modelContext` when supported,
 * tying tool lifetime cleanly to an AbortController disposed on page disconnect.
 */
export function registerSiteWebMCP(host: WebMCPHostBridge): WebMCPRegistration {
	const tools = createSiteWebMCPTools(host);
	const modelContext = getDocumentModelContext();
	const abort = new AbortController();
	const registeredNames: string[] = [];

	if (modelContext) {
		const registrations = tools.map(tool => {
			registeredNames.push(tool.name);
			return Promise.resolve(modelContext.registerTool(tool, { signal: abort.signal })).catch(() => undefined);
		});
		if (typeof modelContext.waitForToolsUntil === 'function') {
			modelContext.waitForToolsUntil(Promise.all(registrations));
		}
	}

	return {
		nativeSupported: Boolean(modelContext),
		tools,
		registeredNames,
		dispose() {
			abort.abort();
		},
	};
}
