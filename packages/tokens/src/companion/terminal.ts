import { authorPaint, type CompanionPresentationRegistry } from './presentation.js';

/** Terminal monospace phosphor workbench companion anatomy over public Parts.
 * Crisp 2px terminal box framing, monospace tracked chrome, zero drop-shadow blur,
 * and high-visibility phosphor selection indicators across dark CRT & light teletype. */
export const terminalTargets = {
	'terminal-action': ['en-button', 'en-toggle-button', '.en-button'],
	'terminal-field': ['en-text-field', 'en-search-input', 'en-textarea', 'en-number-field', 'en-combobox', 'en-select', '.en-input', '.en-textarea', '.en-select'],
	'terminal-surface': ['en-card', 'en-dialog', 'en-drawer', 'en-popover', 'en-hover-card', 'en-menu', 'en-toast', '.en-card', '.en-menu', '.en-listbox'],
	'terminal-tabs': ['en-tabs', 'en-tab'],
	'terminal-badge': ['en-badge', 'en-tag'],
} as const;

export const terminalPresentations = {
	'terminal-action': {
		'console-key': {
			roles: {},
			render(ctx) {
				const controls = ctx.selectors.map(s => /:where\(\.en-/.test(s) ? s : `${s}::part(control)`);
				return authorPaint(ctx.style(controls, [
					'border-start-start-radius: var(--_en-group-radius-ss, 2px);',
					'border-start-end-radius: var(--_en-group-radius-se, 2px);',
					'border-end-start-radius: var(--_en-group-radius-es, 2px);',
					'border-end-end-radius: var(--_en-group-radius-ee, 2px);',
					'font-family: var(--en-font-code-family); letter-spacing: 0.03em; font-weight: 600; box-shadow: none;',
				].join(' ')));
			},
		},
	},
	'terminal-field': {
		'prompt-input': {
			roles: {},
			render(ctx) {
				const controls = ctx.selectors.map(s => /:where\(\.en-/.test(s) ? s : `${s}::part(control)`);
				const focused = controls.map(s => `${s}:focus-visible`);
				return authorPaint([
					ctx.style(controls, 'border-radius: 2px; border: 1px solid var(--en-color-boundary); font-family: var(--en-font-code-family); background: var(--en-color-surface); box-shadow: none;'),
					ctx.style(focused, 'border-color: var(--en-color-focus); outline: 2px solid var(--en-color-focus); outline-offset: 1px;'),
				].join('\n'));
			},
		},
	},
	'terminal-surface': {
		'tui-frame': {
			roles: {},
			render(ctx) {
				const cards = ctx.selectors.filter(s => /\ben-(card|toast)\b|\.en-card\b/.test(s)).map(s => /:where\(\.en-/.test(s) ? s : `${s}::part(base)`);
				const floating = ctx.selectors.filter(s => /\ben-(popover|hover-card|menu)\b|\.en-menu\b|\.en-listbox\b/.test(s)).map(s => /:where\(\.en-/.test(s) ? s : `${s}::part(surface)`);
				const dialogs = ctx.selectors.filter(s => /\ben-(dialog|drawer)\b/.test(s)).map(s => `${s}::part(surface)`);
				return authorPaint([
					cards.length ? ctx.style(cards, 'border-radius: 2px; border: 1px solid var(--en-color-boundary); box-shadow: none;') : '',
					floating.length ? ctx.style(floating, 'border-radius: 2px; border: 1px solid var(--en-color-boundary); box-shadow: none;') : '',
					dialogs.length ? ctx.style(dialogs, 'border-radius: 2px; border: 1px solid var(--en-color-focus); box-shadow: none;') : '',
				].filter(Boolean).join('\n'));
			},
		},
	},
	'terminal-tabs': {
		'prompt-tabs': {
			roles: {},
			render(ctx) {
				const lists = ctx.selectors.filter(s => /\ben-tabs\b/.test(s)).map(s => `${s}::part(tab-list)`);
				const tabs = ctx.selectors.filter(s => /\ben-tab\b/.test(s));
				const base = tabs.map(s => `${s}::part(base)`);
				const selected = tabs.flatMap(s => [`${s}[aria-selected="true"]::part(base)`, `${s}[selected]::part(base)`]);
				return authorPaint([
					lists.length ? ctx.style(lists, 'border-bottom: 1px solid var(--en-color-boundary); gap: 4px;') : '',
					base.length ? ctx.style(base, 'border-radius: 2px 2px 0 0; font-family: var(--en-font-code-family); border: 1px solid transparent; border-bottom: 2px solid transparent;') : '',
					selected.length ? ctx.style(selected, 'background: var(--en-color-selected); border-color: var(--en-color-boundary); border-bottom-color: var(--en-color-focus); color: var(--en-color-text); font-weight: 700;') : '',
				].filter(Boolean).join('\n'));
			},
		},
	},
	'terminal-badge': {
		'status-chip': {
			roles: {},
			render(ctx) {
				const parts = ctx.selectors.map(s => `${s}::part(base)`);
				return authorPaint(ctx.style(parts, 'border-radius: 2px; font-family: var(--en-font-code-family); border: 1px solid var(--en-color-line);'));
			},
		},
	},
} as const satisfies CompanionPresentationRegistry;
