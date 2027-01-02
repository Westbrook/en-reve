import { authorPaint, type CompanionPresentationRegistry } from './presentation.js';

/** Airbnb-inspired component anatomy over public Parts and native recipes.
 * Captures Airbnb's restraint: single Rausch voltage, pure white canvas,
 * soft 14px cards with one shadow tier on hover, pill search bar, crisp
 * 2px ink focus border (no glow), ink-underline active tabs, and monochrome
 * ink star ratings. All hover rules are gated on (hover: hover). */
export const airbnbTargets = {
	'airbnb-action': ['en-button', 'en-toggle-button', '.en-button'],
	'airbnb-field': ['en-text-field', 'en-text-field[type="search"]', 'en-textarea', 'en-number-field', 'en-combobox', 'en-select', '.en-input', '.en-textarea', '.en-select'],
	'airbnb-surface': ['en-card', 'en-dialog', 'en-drawer', 'en-popover', 'en-hover-card', 'en-menu', 'en-toast', '.en-card', '.en-menu', '.en-listbox'],
	'airbnb-tabs': ['en-tabs', 'en-tab'],
	'airbnb-rating': ['en-rating'],
} as const;

export const airbnbPresentations = {
	'airbnb-action': {
		'soft-cta': {
			roles: {},
			render(ctx) {
				const controls = ctx.selectors.map(s => /:where\(\.en-/.test(s) ? s : `${s}::part(control)`);
				const secondary = ctx.selectors.map(s => /:where\(\.en-/.test(s)
					? `${s}[data-variant="secondary"]:not([aria-pressed="true"]):not([aria-pressed="mixed"])`
					: `${s}[variant="secondary"]:not([pressed="true"]):not([pressed="mixed"])::part(control)`);
				const active = ctx.selectors.map(s => /:where\(\.en-/.test(s) ? `${s}:not(:disabled):not([aria-disabled="true"]):active` : `${s}:not(:disabled):not([aria-disabled="true"])::part(control):active`);
				return authorPaint([
					ctx.style(controls, [
						'font-weight: 500; letter-spacing: 0;',
						'border-start-start-radius: var(--_en-group-radius-ss, var(--en-button-radius, var(--en-radius-control)));',
						'border-start-end-radius: var(--_en-group-radius-se, var(--en-button-radius, var(--en-radius-control)));',
						'border-end-start-radius: var(--_en-group-radius-es, var(--en-button-radius, var(--en-radius-control)));',
						'border-end-end-radius: var(--_en-group-radius-ee, var(--en-button-radius, var(--en-radius-control)));',
					].join(' ')),
					ctx.style(secondary, 'border-width: 1px; border-color: var(--en-color-text); background: var(--en-color-surface); color: var(--en-color-text);'),
					ctx.style(active, 'box-shadow: none;'),
				].join('\n'));
			},
		},
	},
	'airbnb-field': {
		'crisp-focus': {
			roles: {},
			render(ctx) {
				const isDark = ctx.mode === 'dark';
				const shadow = isDark
					? 'rgba(0, 0, 0, 0.24) 0 0 0 1px, rgba(0, 0, 0, 0.36) 0 2px 6px, rgba(0, 0, 0, 0.48) 0 4px 8px'
					: 'rgba(0, 0, 0, 0.02) 0 0 0 1px, rgba(0, 0, 0, 0.04) 0 2px 6px, rgba(0, 0, 0, 0.1) 0 4px 8px';
				const isSearch = (s: string) => /\ben-text-field\[type="search"\]/.test(s);
				const controls = ctx.selectors.filter(s => !isSearch(s)).map(s => /:where\(\.en-/.test(s) ? s : `${s}::part(control)`);
				const focused = controls.map(s => `${s}:focus-visible`);
				const searchHosts = ctx.selectors.filter(isSearch);
				const searchControls = searchHosts.map(s => `${s}::part(control)`);
				const searchFocused = searchHosts.map(s => `${s}::part(control):focus-visible`);
				return authorPaint([
					controls.length ? ctx.style(controls, 'border-radius: var(--en-radius-control); background: var(--en-color-surface);') : '',
					focused.length ? ctx.style(focused, 'border-width: 2px; border-color: var(--en-color-focus); outline: none; box-shadow: none;') : '',
					searchControls.length ? ctx.style(searchControls, `border-radius: 9999px; border-color: var(--en-color-line); background: var(--en-color-surface); box-shadow: ${shadow};`) : '',
					searchFocused.length ? ctx.style(searchFocused, `border-width: 2px; border-color: var(--en-color-focus); outline: none; box-shadow: ${shadow};`) : '',
				].filter(Boolean).join('\n'));
			},
		},
	},
	'airbnb-surface': {
		'single-tier-card': {
			roles: {},
			render(ctx) {
				const isDark = ctx.mode === 'dark';
				const shadow = isDark
					? 'rgba(0, 0, 0, 0.24) 0 0 0 1px, rgba(0, 0, 0, 0.36) 0 2px 6px, rgba(0, 0, 0, 0.48) 0 4px 8px'
					: 'rgba(0, 0, 0, 0.02) 0 0 0 1px, rgba(0, 0, 0, 0.04) 0 2px 6px, rgba(0, 0, 0, 0.1) 0 4px 8px';
				const cards = ctx.selectors.filter(s => /\ben-card\b|\.en-card\b/.test(s)).map(s => /:where\(\.en-/.test(s) ? s : `${s}::part(base)`);
				const cardHover = cards.map(s => `${s}:hover`);
				const floating = ctx.selectors.filter(s => /\ben-(popover|hover-card|menu|toast)\b|\.en-menu\b|\.en-listbox\b/.test(s)).map(s => /:where\(\.en-/.test(s) ? s : `${s}::part(surface)`);
				const dialogs = ctx.selectors.filter(s => /\ben-dialog\b/.test(s)).map(s => `${s}::part(dialog)`);
				return authorPaint([
					cards.length ? ctx.style(cards, 'border-radius: var(--en-radius-container); border: 1px solid var(--en-color-line); background: var(--en-color-surface); transition: box-shadow 200ms cubic-bezier(0.22, 1, 0.36, 1);') : '',
					cardHover.length ? `@media (hover: hover) { ${ctx.style(cardHover, `box-shadow: ${shadow};`)} }` : '',
					cards.length ? `@media (prefers-reduced-motion: reduce) { ${ctx.style(cards, 'transition: none;')} }` : '',
					floating.length ? ctx.style(floating, `border-radius: var(--en-radius-container); border: 1px solid var(--en-color-line); box-shadow: ${shadow};`) : '',
					dialogs.length ? ctx.style(dialogs, `border-radius: var(--en-radius-dialog); border: 1px solid var(--en-color-line); box-shadow: ${shadow};`) : '',
				].filter(Boolean).join('\n'));
			},
		},
	},
	'airbnb-tabs': {
		'ink-underline': {
			roles: {},
			render(ctx) {
				const lists = ctx.selectors.filter(s => /\ben-tabs\b/.test(s)).map(s => `${s}::part(tab-list)`);
				const tabs = ctx.selectors.filter(s => /\ben-tab\b/.test(s));
				const base = tabs.map(s => `${s}::part(base)`);
				const selected = tabs.flatMap(s => [`${s}[aria-selected="true"]::part(base)`, `${s}[selected]::part(base)`]);
				const hovered = tabs.map(s => `${s}:not([disabled]):not([aria-disabled="true"]):not([aria-selected="true"]):not([selected])::part(base):hover`);
				return authorPaint([
					lists.length ? ctx.style(lists, 'gap: 24px; border-bottom: 1px solid var(--en-color-line);') : '',
					base.length ? ctx.style(base, 'background: transparent; border: none; border-bottom: 2px solid transparent; border-radius: 0; color: var(--en-color-text-muted); font-weight: 500;') : '',
					hovered.length ? `@media (hover: hover) { ${ctx.style(hovered, 'color: var(--en-color-text); background: transparent;')} }` : '',
					selected.length ? ctx.style(selected, 'color: var(--en-color-text); font-weight: 600; border-bottom-color: var(--en-color-text); background: transparent;') : '',
				].filter(Boolean).join('\n'));
			},
		},
	},
	'airbnb-rating': {
		'ink-stars': {
			roles: {},
			render(ctx) {
				const stars = ctx.selectors.map(s => `${s}::part(star)`);
				return authorPaint(ctx.style(stars, '--en-color-action-text: var(--en-color-text); color: var(--en-color-text);'));
			},
		},
	},
} as const satisfies CompanionPresentationRegistry;
