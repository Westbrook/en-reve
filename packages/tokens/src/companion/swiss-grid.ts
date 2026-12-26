import { authorPaint, type CompanionPresentationRegistry } from './presentation.js';

/** Swiss Grid (International Typographic Style) companion anatomy over public Parts.
 * Strict 0px corners, flat exposed 1px hairlines, uppercase micro-labels on
 * actions and tabs, and bold vermilion structural selection indicators. */
export const swissGridTargets = {
	'swiss-action': ['en-button', 'en-toggle-button', '.en-button'],
	'swiss-field': ['en-text-field', 'en-search-input', 'en-textarea', 'en-number-field', 'en-combobox', 'en-select', '.en-input', '.en-textarea', '.en-select'],
	'swiss-surface': ['en-card', 'en-dialog', 'en-drawer', 'en-popover', 'en-hover-card', 'en-menu', 'en-toast', '.en-card', '.en-menu', '.en-listbox'],
	'swiss-tabs': ['en-tabs', 'en-tab'],
	'swiss-badge': ['en-badge', 'en-tag'],
} as const;

export const swissGridPresentations = {
	'swiss-action': {
		'monograph-button': {
			roles: {},
			render(ctx) {
				const controls = ctx.selectors.map(s => /:where\(\.en-/.test(s) ? s : `${s}::part(control)`);
				return authorPaint(ctx.style(controls, 'border-radius: 0; text-transform: uppercase; letter-spacing: 0.06em; font-weight: 600; box-shadow: none;'));
			},
		},
	},
	'swiss-field': {
		'hairline-field': {
			roles: {},
			render(ctx) {
				const controls = ctx.selectors.map(s => /:where\(\.en-/.test(s) ? s : `${s}::part(control)`);
				const focused = controls.map(s => `${s}:focus-visible`);
				return authorPaint([
					ctx.style(controls, 'border-radius: 0; border-width: 1px; border-color: var(--en-color-boundary); background: var(--en-color-surface); box-shadow: none;'),
					ctx.style(focused, 'border-color: var(--en-color-focus); outline: 2px solid var(--en-color-focus); outline-offset: -1px;'),
				].join('\n'));
			},
		},
	},
	'swiss-surface': {
		'exposed-grid': {
			roles: {},
			render(ctx) {
				const cards = ctx.selectors.filter(s => /\ben-(card|toast)\b|\.en-card\b/.test(s)).map(s => /:where\(\.en-/.test(s) ? s : `${s}::part(base)`);
				const floating = ctx.selectors.filter(s => /\ben-(popover|hover-card|menu)\b|\.en-menu\b|\.en-listbox\b/.test(s)).map(s => /:where\(\.en-/.test(s) ? s : `${s}::part(surface)`);
				const dialogs = ctx.selectors.filter(s => /\ben-(dialog|drawer)\b/.test(s)).map(s => `${s}::part(surface)`);
				return authorPaint([
					cards.length ? ctx.style(cards, 'border-radius: 0; border: 1px solid var(--en-color-boundary); box-shadow: none;') : '',
					floating.length ? ctx.style(floating, 'border-radius: 0; border: 1px solid var(--en-color-boundary); box-shadow: none;') : '',
					dialogs.length ? ctx.style(dialogs, 'border-radius: 0; border: 2px solid var(--en-color-boundary); box-shadow: none;') : '',
				].filter(Boolean).join('\n'));
			},
		},
	},
	'swiss-tabs': {
		'ruled-tabs': {
			roles: {},
			render(ctx) {
				const lists = ctx.selectors.filter(s => /\ben-tabs\b/.test(s)).map(s => `${s}::part(tab-list)`);
				const tabs = ctx.selectors.filter(s => /\ben-tab\b/.test(s));
				const base = tabs.map(s => `${s}::part(base)`);
				const selected = tabs.flatMap(s => [`${s}[aria-selected="true"]::part(base)`, `${s}[selected]::part(base)`]);
				return authorPaint([
					lists.length ? ctx.style(lists, 'gap: 0; border-bottom: 1px solid var(--en-color-boundary);') : '',
					base.length ? ctx.style(base, 'border-radius: 0; text-transform: uppercase; letter-spacing: 0.06em; font-weight: 600; border: none; border-bottom: 3px solid transparent; background: transparent;') : '',
					selected.length ? ctx.style(selected, 'border-bottom-color: var(--en-color-action); color: var(--en-color-text); background: transparent;') : '',
				].filter(Boolean).join('\n'));
			},
		},
	},
	'swiss-badge': {
		'index-tag': {
			roles: {},
			render(ctx) {
				const parts = ctx.selectors.map(s => `${s}::part(base)`);
				return authorPaint(ctx.style(parts, 'border-radius: 0; text-transform: uppercase; letter-spacing: 0.07em; font-variant-numeric: tabular-nums;'));
			},
		},
	},
} as const satisfies CompanionPresentationRegistry;
