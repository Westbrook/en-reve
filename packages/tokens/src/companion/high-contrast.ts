import { authorPaint, type CompanionPresentationRegistry } from './presentation.js';

/** High-Contrast WCAG AAA reference starter over public Parts and native recipes.
 * Enforces unambiguous 2px control/card borders, high-visibility double focus
 * rings, underlined links, and crisp selection outlines in both light and dark
 * branches while yielding cleanly to forced-colors mode. */
export const highContrastTargets = {
	'hc-action': ['en-button', 'en-toggle-button', '.en-button'],
	'hc-field': ['en-text-field', 'en-search-input', 'en-textarea', 'en-number-field', 'en-combobox', 'en-select', '.en-input', '.en-textarea', '.en-select'],
	'hc-surface': ['en-card', 'en-dialog', 'en-drawer', 'en-popover', 'en-hover-card', 'en-menu', 'en-toast', '.en-card', '.en-menu', '.en-listbox'],
	'hc-tabs': ['en-tabs', 'en-tab'],
	'hc-link': ['en-link', '.en-link'],
} as const;

export const highContrastPresentations = {
	'hc-action': {
		'aaa-frame': {
			roles: {},
			render(ctx) {
				const controls = ctx.selectors.map(s => /:where\(\.en-/.test(s) ? s : `${s}::part(control)`);
				const focused = controls.map(s => `${s}:focus-visible`);
				return authorPaint([
					ctx.style(controls, 'border-width: 2px; border-style: solid; font-weight: 700; box-shadow: none;'),
					ctx.style(focused, 'outline: 3px solid var(--en-color-focus); outline-offset: 2px;'),
				].join('\n'));
			},
		},
	},
	'hc-field': {
		'aaa-field': {
			roles: {},
			render(ctx) {
				const controls = ctx.selectors.map(s => /:where\(\.en-/.test(s) ? s : `${s}::part(control)`);
				const focused = controls.map(s => `${s}:focus-visible`);
				return authorPaint([
					ctx.style(controls, 'border-width: 2px; border-color: var(--en-color-boundary); background: var(--en-color-surface); color: var(--en-color-text);'),
					ctx.style(focused, 'border-color: var(--en-color-focus); outline: 3px solid var(--en-color-focus); outline-offset: 2px;'),
				].join('\n'));
			},
		},
	},
	'hc-surface': {
		'aaa-surface': {
			roles: {},
			render(ctx) {
				const cards = ctx.selectors.filter(s => /\ben-(card|toast)\b|\.en-card\b/.test(s)).map(s => /:where\(\.en-/.test(s) ? s : `${s}::part(base)`);
				const floating = ctx.selectors.filter(s => /\ben-(popover|hover-card|menu)\b|\.en-menu\b|\.en-listbox\b/.test(s)).map(s => /:where\(\.en-/.test(s) ? s : `${s}::part(surface)`);
				const dialogs = ctx.selectors.filter(s => /\ben-(dialog|drawer)\b/.test(s)).map(s => `${s}::part(surface)`);
				return authorPaint([
					cards.length ? ctx.style(cards, 'border: 2px solid var(--en-color-boundary); box-shadow: none;') : '',
					floating.length ? ctx.style(floating, 'border: 2px solid var(--en-color-boundary); box-shadow: none;') : '',
					dialogs.length ? ctx.style(dialogs, 'border: 2px solid var(--en-color-boundary); box-shadow: none;') : '',
				].filter(Boolean).join('\n'));
			},
		},
	},
	'hc-tabs': {
		'aaa-tabs': {
			roles: {},
			render(ctx) {
				const lists = ctx.selectors.filter(s => /\ben-tabs\b/.test(s)).map(s => `${s}::part(tab-list)`);
				const tabs = ctx.selectors.filter(s => /\ben-tab\b/.test(s));
				const base = tabs.map(s => `${s}::part(base)`);
				const selected = tabs.flatMap(s => [`${s}[aria-selected="true"]::part(base)`, `${s}[selected]::part(base)`]);
				const focused = tabs.map(s => `${s}::part(base):focus-visible`);
				return authorPaint([
					lists.length ? ctx.style(lists, 'border-bottom: 2px solid var(--en-color-boundary);') : '',
					base.length ? ctx.style(base, 'font-weight: 700; border: 2px solid transparent; border-bottom-width: 3px;') : '',
					selected.length ? ctx.style(selected, 'background: var(--en-color-selected); color: var(--en-color-text); border-color: var(--en-color-boundary); border-bottom-color: var(--en-color-focus);') : '',
					focused.length ? ctx.style(focused, 'outline: 3px solid var(--en-color-focus); outline-offset: 2px;') : '',
				].filter(Boolean).join('\n'));
			},
		},
	},
	'hc-link': {
		'always-underlined': {
			roles: {},
			render(ctx) {
				const links = ctx.selectors.map(s => /:where\(\.en-/.test(s) ? s : `${s}::part(control)`);
				return authorPaint(ctx.style(links, 'text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 3px; font-weight: 700;'));
			},
		},
	},
} as const satisfies CompanionPresentationRegistry;
