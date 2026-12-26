import catalogIndex from '../generated/site-catalog-index.js';
import presetItems from '../generated/showcase-items.js';

export interface SiteComponentEntry {
	readonly tagName: string;
	readonly slug: string;
	readonly displayName: string;
	readonly description: string;
	readonly category: string;
	readonly definitionImport: string;
	readonly classImport: string;
	readonly className: string;
	readonly attrCount: number;
	readonly eventCount: number;
	readonly partCount: number;
	readonly href: string;
}

export interface SiteSkillEntry {
	readonly id: string;
	readonly name: string;
	readonly summary: string;
	readonly useWhen: string;
}

export interface SiteThemeSummary {
	readonly id: string;
	readonly label: string;
	readonly group: 'core' | 'original' | 'inspired';
	readonly tagline: string;
}

const CATEGORY_RULES: readonly [string, RegExp][] = [
	['Actions', /^en-(button|button-group|toggle-button|toggle-group|link|action-overflow|toolbar)/],
	['Forms & Input', /^en-(text-field|input|textarea|checkbox|switch|radio|field|search-input|number-field|otp-field|slider|range-slider|rating|file-upload|validation-summary|date-input|questionnaire)/],
	['Selection & Pickers', /^en-(select|combobox|multiselect|choice-option|segmented-|calendar|date-picker|time-field|color-)/],
	['Navigation', /^en-(tabs|tab|navigation|breadcrumb|pagination|tree|progress-step)/],
	['Overlays & Menus', /^en-(dialog|drawer|sheet|popover|tooltip|hover-card|menu|menubar|command|toast|context-menu)/],
	['Data & Collections', /^en-(table|data-table|selection-collection|query-builder|carousel|accordion|split-view|splitter|stack|media-viewer)/],
	['Collaboration & Rich Editing', /^en-(chat|token-editor|rich-text|editor-|presence|activity|transcript)/],
	['Feedback & Display', /^en-(alert|badge|tag|avatar|icon|progress|spinner|skeleton|card|qr-code|chart|swatch)/],
];

export function stripTagPrefix(tagName: string): string {
	return tagName.replace(/^en-/, '');
}

export function formatComponentTitle(slug: string): string {
	return slug
		.split('-')
		.map(part => (part === 'qr' || part === 'otp' ? part.toUpperCase() : part.charAt(0).toUpperCase() + part.slice(1)))
		.join(' ');
}

export function categorizeComponent(tagName: string): string {
	for (const [category, pattern] of CATEGORY_RULES) {
		if (pattern.test(tagName)) return category;
	}
	return 'Layout & Primitives';
}

export const SITE_COMPONENTS: readonly SiteComponentEntry[] = Object.freeze(
	catalogIndex.components.map(component => {
		const slug = stripTagPrefix(component.tagName);
		return {
			tagName: component.tagName,
			slug,
			displayName: formatComponentTitle(slug),
			description: component.description || `${component.tagName} custom element.`,
			category: categorizeComponent(component.tagName),
			definitionImport: component.definitionImport,
			classImport: component.classImport,
			className: component.className,
			attrCount: component.attrCount ?? 0,
			eventCount: component.eventCount ?? 0,
			partCount: component.partCount ?? 0,
			href: `/components/${slug}/`,
		};
	}),
);

export const COMPONENT_CATEGORIES: readonly { name: string; items: readonly SiteComponentEntry[] }[] = Object.freeze(
	[...new Set(SITE_COMPONENTS.map(item => item.category))]
		.map(name => ({
			name,
			items: SITE_COMPONENTS.filter(item => item.category === name),
		})),
);

const THEME_TAGLINES: Record<string, { group: 'core' | 'original' | 'inspired'; tagline: string }> = {
	default: { group: 'core', tagline: 'Balanced ink, crisp hairlines, and optical contrast built for creative work.' },
	observatory: { group: 'original', tagline: 'Atmospheric translucent glass, specular edges, and archival field-study telemetry.' },
	sleeve: { group: 'original', tagline: 'Blue Note record-sleeve geometry with tactile ink stamps and bold editorial color.' },
	vellum: { group: 'original', tagline: 'Warm archival paper, serif hierarchy, and quiet museum-grade surface contrast.' },
	signal: { group: 'original', tagline: 'High-precision instrumentation with sharp telemetry accents and disciplined density.' },
	kinetic: { group: 'original', tagline: 'Expressive spring timing, confident radius geometry, and lively interactive states.' },
	'high-contrast': { group: 'original', tagline: 'WCAG AAA contrast ratios, unambiguous 2px structural borders, and 3px focus contours.' },
	'swiss-grid': { group: 'original', tagline: 'International Typographic Style with 0px hairlines, uppercase tracking, and vermilion rules.' },
	terminal: { group: 'original', tagline: 'Monospace phosphor CRT and teletype workbench with crisp 2px box framing.' },
	'airbnb-inspired': { group: 'inspired', tagline: 'Hospitality-warm coral accents, soft pill controls, and generous card breathing room.' },
	'spectrum-inspired': { group: 'inspired', tagline: 'Adobe Spectrum 2 proportions, quiet neutral ramps, and high-clarity toolbars.' },
	'fluent-inspired': { group: 'inspired', tagline: 'Microsoft Fluent 2 elevation layers, bottom-accent inputs, and clean neutral chrome.' },
	'shadcn-inspired': { group: 'inspired', tagline: 'High-contrast monochrome surfaces, crisp 1px borders, and restrained utility controls.' },
	'radix-inspired': { group: 'inspired', tagline: 'Optical neutral scales, soft tint surfaces, and accessible focus clarity.' },
	'web-awesome-inspired': { group: 'inspired', tagline: 'Friendly modern web-component geometry with crisp borders and balanced weight.' },
	'astryx-inspired': { group: 'inspired', tagline: 'Precision enterprise structure with cool slate layering and tight hierarchy.' },
	'chakra-inspired': { group: 'inspired', tagline: 'Approachable teal accents, rounded controls, and clear interactive affordances.' },
	'holotable-inspired': { group: 'inspired', tagline: 'Deep obsidian canvas, cyan telemetry highlights, and spatial console contrast.' },
};

export const SITE_THEMES: readonly SiteThemeSummary[] = Object.freeze(
	presetItems.map(item => {
		const meta = THEME_TAGLINES[item.value] ?? { group: 'inspired', tagline: 'Compiled token theme with paired light and dark appearances.' };
		return {
			id: item.value,
			label: item.value === 'default' ? 'En Reve Default' : item.label,
			group: meta.group,
			tagline: meta.tagline,
		};
	}),
);

export const HERO_FEATURED_THEMES: readonly { id: string; label: string }[] = Object.freeze([
	{ id: 'default', label: 'Default' },
	{ id: 'observatory', label: 'Observatory' },
	{ id: 'sleeve', label: 'Sleeve' },
	{ id: 'swiss-grid', label: 'Swiss Grid' },
	{ id: 'terminal', label: 'Terminal' },
	{ id: 'high-contrast', label: 'High Contrast' },
	{ id: 'airbnb-inspired', label: 'Airbnb' },
	{ id: 'spectrum-inspired', label: 'Spectrum' },
]);

export const SITE_SKILLS: readonly SiteSkillEntry[] = Object.freeze([
	{
		id: 'en-reve-consume',
		name: 'Consume Components',
		summary: 'Install and wire individual En Reve elements with explicit registration, cancelable en-change transactions, and slots.',
		useWhen: 'Integrating existing components into an HTML, Lit, React, Vue, or Svelte page.',
	},
	{
		id: 'en-reve-theme',
		name: 'Author & Customize Themes',
		summary: 'Build full compiled themes, partial patches, scoped subtrees, --en-* hooks, and ::part() overrides.',
		useWhen: 'Styling En Reve without breaking dark mode, forced colors, or shadow encapsulation.',
	},
	{
		id: 'en-reve-accessibility',
		name: 'Accessibility & Verification',
		summary: 'Audit FACE, referenceTarget, keyboard focus, reduced motion, and separate automated checks from manual AT acceptance.',
		useWhen: 'Hardening forms, overlays, keyboard traps, or writing honest accessibility evidence.',
	},
	{
		id: 'en-reve-app',
		name: 'Build Applications',
		summary: 'Compose full creative workflows with Signals, routing, SSR/DSD hydration parity, and service adapters.',
		useWhen: 'Architecting multi-view applications with En Reve.',
	},
	{
		id: 'en-reve-test',
		name: 'Functional & Browser Testing',
		summary: 'Plan and run reproducible Playwright, unit, and SSR qualification suites.',
		useWhen: 'Validating behavioral regressions across Chromium, Firefox, and WebKit.',
	},
	{
		id: 'en-reve-component',
		name: 'Author Library Components',
		summary: 'Extend tokens, styles, primitives, custom element definitions, and metadata manifests.',
		useWhen: 'Contributing a new element or primitive to the En Reve library itself.',
	},
	{
		id: 'en-reve-document',
		name: 'Document & Verify Contracts',
		summary: 'Maintain source-bound examples, guides, CEM manifests, and machine-readable contract indexes.',
		useWhen: 'Updating documentation or verifying public API freshness.',
	},
]);

export const PACKAGE_VERSION = catalogIndex.packageVersion;
export const COMPONENT_COUNT = SITE_COMPONENTS.length;
export const THEME_COUNT = SITE_THEMES.length;
export const ORIGINAL_THEME_COUNT = SITE_THEMES.filter(theme => theme.group === 'original').length;
export const INSPIRED_THEME_COUNT = SITE_THEMES.filter(theme => theme.group === 'inspired').length;
