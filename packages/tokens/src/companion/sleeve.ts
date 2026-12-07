import { authorPaint, type CompanionPresentationRegistry } from './presentation.js';

export const sleeveTargets = {
	'sleeve-segmented': ['en-segmented-control'],
	'sleeve-tabs': ['en-tabs', 'en-tab'],
	'sleeve-action': ['en-button', 'en-toggle-button', '.en-button'],
	'sleeve-surface': ['en-card', 'en-dialog', 'en-popover', 'en-alert', '.en-card'],
	'sleeve-stamp': [
		'en-badge', 'en-tag', 'en-pagination', 'en-accordion-item',
		'en-checkbox', 'en-switch', 'en-radio',
		'en-text-field', 'en-select', 'en-combobox', 'en-textarea', 'en-search-input', 'en-number-field',
	],
} as const;

export const sleevePresentations = {
	'sleeve-segmented': {
		'tilted-stamp': {
			roles: {},
			render(ctx) {
				const options = ctx.selectors.map(s => `${s}::part(options)`);
				const option = ctx.selectors.map(s => `${s}::part(option)`);
				const optionHover = ctx.selectors.map(s => `${s}::part(option-enabled):hover`);
				const selected = ctx.selectors.map(s => `${s}::part(option-selected)`);
				return authorPaint([
					ctx.style(options, 'background: transparent; border: none; padding: 0.3rem 0.15rem; gap: 0.5rem; overflow: visible;'),
					ctx.style(option, [
						'background: transparent;',
						'border: none;',
						'border-bottom: 2px solid var(--en-color-line);',
						'border-radius: 0;',
						'color: var(--en-color-text);',
						'font-family: var(--en-font-heading-small-family);',
						'font-weight: 700;',
						'letter-spacing: 0.03em;',
						'text-transform: uppercase;',
						'transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease;',
					].join(' ')),
					`@media (prefers-reduced-motion: no-preference) { ${ctx.style(option, 'transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease, rotate 180ms cubic-bezier(0.2, 0.8, 0.2, 1), scale 180ms cubic-bezier(0.2, 0.8, 0.2, 1);')} }`,
					`@media (hover: hover) { ${ctx.style(optionHover, 'background: var(--en-color-surface-subtle); border-bottom-color: var(--en-color-action);')} }`,
					ctx.style(selected, [
						'background: var(--en-color-action);',
						'color: var(--en-color-on-action);',
						'border-bottom-color: var(--en-color-action);',
						'rotate: -3deg;',
						'scale: 1.05;',
						'z-index: 1;',
						'box-shadow: 3px 3px 0 var(--en-color-text);',
					].join(' ')),
				].join('\n'));
			},
		},
	},
	'sleeve-tabs': {
		'tilted-stamp': {
			roles: {},
			render(ctx) {
				const lists = ctx.selectors.filter(s => /\ben-tabs\b/.test(s)).map(s => `${s}::part(tablist)`);
				const tabs = ctx.selectors.filter(s => /\ben-tab\b/.test(s));
				const controls = tabs.map(s => `${s}::part(control)`);
				const selected = tabs.flatMap(s => [`${s}[selected]::part(control)`, `${s}::part(control)[aria-selected="true"]`]);
				const hovered = tabs.map(s => `${s}:not([disabled]):not([aria-disabled="true"])::part(control):hover`);
				return authorPaint([
					lists.length ? ctx.style(lists, 'background: transparent; border: none; border-bottom: 2px solid var(--en-color-line); gap: 0.5rem; padding-block: 0.3rem; overflow: visible;') : '',
					controls.length ? ctx.style(controls, [
						'border-radius: 0;',
						'font-family: var(--en-font-heading-small-family);',
						'font-weight: 700;',
						'letter-spacing: 0.03em;',
						'text-transform: uppercase;',
					].join(' ')) : '',
					controls.length ? `@media (prefers-reduced-motion: no-preference) { ${ctx.style(controls, 'transition: background-color 150ms ease, color 150ms ease, rotate 180ms cubic-bezier(0.2, 0.8, 0.2, 1), scale 180ms cubic-bezier(0.2, 0.8, 0.2, 1);')} }` : '',
					hovered.length ? `@media (hover: hover) { ${ctx.style(hovered, 'background: var(--en-color-surface-subtle);')} }` : '',
					selected.length ? ctx.style(selected, [
						'background: var(--en-color-action);',
						'color: var(--en-color-on-action);',
						'border-color: var(--en-color-action);',
						'rotate: -2deg;',
						'scale: 1.04;',
						'z-index: 1;',
						'box-shadow: 3px 3px 0 var(--en-color-text);',
					].join(' ')) : '',
				].filter(Boolean).join('\n'));
			},
		},
	},
	'sleeve-action': {
		'print-stamp': {
			roles: {},
			render(ctx) {
				const buttons = ctx.selectors.filter(s => /\ben-button\b/.test(s));
				const toggles = ctx.selectors.filter(s => /\ben-toggle-button\b/.test(s));
				const controls = [...buttons, ...toggles].map(s => `${s}::part(control)`);
				const primary = buttons.map(s => `${s}:not([variant="secondary"]):not([variant="ghost"])::part(control)`);
				const pressedToggle = toggles.map(s => `${s}[pressed]::part(control)`);
				return authorPaint([
					controls.length ? ctx.style(controls, [
						'border-radius: 0;',
						'font-family: var(--en-font-heading-small-family);',
						'font-weight: 700;',
						'letter-spacing: 0.04em;',
						'text-transform: uppercase;',
					].join(' ')) : '',
					primary.length ? ctx.style(primary, 'box-shadow: 3px 3px 0 var(--en-color-text);') : '',
					pressedToggle.length ? ctx.style(pressedToggle, [
						'background: var(--en-color-action);',
						'color: var(--en-color-on-action);',
						'border-color: var(--en-color-action);',
						'rotate: -2deg;',
						'scale: 1.04;',
						'z-index: 1;',
						'box-shadow: 3px 3px 0 var(--en-color-text);',
					].join(' ')) : '',
					controls.length ? `@media (prefers-reduced-motion: no-preference) { ${ctx.style(controls, 'transition: background-color 150ms ease, color 150ms ease, rotate 180ms cubic-bezier(0.2, 0.8, 0.2, 1), scale 180ms cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 120ms ease;')} }` : '',
				].filter(Boolean).join('\n'));
			},
		},
	},
	'sleeve-surface': {
		'swiss-frame': {
			roles: {},
			render(ctx) {
				const hosts = ctx.selectors.filter(s => !/:where\(\.en-/.test(s));
				const natives = ctx.selectors.filter(s => /:where\(\.en-/.test(s));
				const surfaces = [
					...hosts.map(s => /\ben-(?:card|alert)\b/.test(s) ? `${s}::part(base)` : `${s}::part(surface)`),
					...natives,
				];
				return authorPaint(ctx.style(surfaces, [
					'border-radius: 0;',
					'border: 2px solid var(--en-color-text);',
					'box-shadow: 4px 4px 0 var(--en-color-text);',
				].join(' ')));
			},
		},
	},
	'sleeve-stamp': {
		'component-stamps': {
			roles: {},
			render(ctx) {
				const badges = ctx.selectors.filter(s => /\ben-(?:badge|tag)\b/.test(s));
				const pagination = ctx.selectors.filter(s => /\ben-pagination\b/.test(s));
				const accordion = ctx.selectors.filter(s => /\ben-accordion-item\b/.test(s));
				const choices = ctx.selectors.filter(s => /\ben-(?:checkbox|switch|radio)\b/.test(s));
				const fields = ctx.selectors.filter(s => /\ben-(?:text-field|select|combobox|textarea|search-input|number-field)\b/.test(s));
				return authorPaint([
					badges.length ? ctx.style(
						badges.map(s => `${s}::part(base)`),
						'border-radius: 0; font-family: var(--en-font-heading-small-family); font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; border: 1.5px solid var(--en-color-text); box-shadow: 2px 2px 0 var(--en-color-text);',
					) : '',
					badges.length ? ctx.style(
						badges.map(s => `${s}[variant="accent"]::part(base)`),
						'rotate: -1.5deg;',
					) : '',
					pagination.length ? ctx.style(
						pagination.map(s => `${s}::part(page-current)`),
						'background: var(--en-color-action); color: var(--en-color-on-action); border-color: var(--en-color-action); rotate: -3deg; scale: 1.05; z-index: 1; box-shadow: 3px 3px 0 var(--en-color-text);',
					) : '',
					accordion.length ? ctx.style(
						accordion.map(s => `${s}::part(summary)`),
						'font-family: var(--en-font-heading-small-family); font-weight: 700; letter-spacing: 0.03em; text-transform: uppercase; border-radius: 0;',
					) : '',
					choices.length ? ctx.style(
						choices.map(s => `${s}::part(control):checked`),
						'box-shadow: 2px 2px 0 var(--en-color-text);',
					) : '',
					fields.length ? ctx.style(
						fields.map(s => `${s}::part(control)`),
						'border-radius: 0; border-width: 2px;',
					) : '',
					fields.length ? ctx.style(
						fields.map(s => `${s}:focus-within::part(control)`),
						'box-shadow: 3px 3px 0 var(--en-color-action);',
					) : '',
				].filter(Boolean).join('\n'));
			},
		},
	},
} as const satisfies CompanionPresentationRegistry;
