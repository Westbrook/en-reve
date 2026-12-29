import { authorPaint, type CompanionPresentationRegistry } from './presentation.js';

export const sleeveTargets = {
	'sleeve-canvas': ['[data-en-theme]'],
	'sleeve-segmented': ['en-segmented-control'],
	'sleeve-tabs': ['en-tabs', 'en-tab'],
	'sleeve-action': ['en-button', 'en-toggle-button', '.en-button'],
	'sleeve-surface': ['en-card', 'en-dialog', 'en-drawer', 'en-popover', 'en-hover-card', 'en-menu', 'en-tooltip', 'en-toast', 'en-alert', '.en-card', '.en-menu', '.en-tooltip', '.en-listbox'],
	'sleeve-stamp': [
		'en-badge', 'en-tag', 'en-pagination', 'en-accordion-item',
		'en-checkbox', 'en-switch', 'en-radio', 'en-slider',
		'en-text-field', 'en-select', 'en-combobox', 'en-textarea', 'en-search-input', 'en-number-field',
	],
} as const;

export const sleevePresentations = {
	'sleeve-canvas': {
		'sleeve-canvas': {
			roles: {},
			render(ctx) {
				const isDark = ctx.mode === 'dark';
				const gradient = isDark
					? 'radial-gradient(circle at 88% 8%, rgba(255, 107, 79, 0.14), transparent 36%), linear-gradient(180deg, rgba(255, 107, 79, 0.05) 0, transparent 240px), #110e0d'
					: 'radial-gradient(circle at 88% 8%, rgba(188, 34, 9, 0.08), transparent 36%), linear-gradient(180deg, rgba(188, 34, 9, 0.045) 0, transparent 240px), #f6efea';
				return authorPaint(ctx.style(ctx.selectors, [
					`--en-canvas-background: ${gradient};`,
					'border-block-start: 10px solid var(--en-color-action);',
					`background: ${gradient};`,
				].join(' ')));
			},
		},
	},
	'sleeve-segmented': {
		'tilted-stamp': {
			roles: {},
			render(ctx) {
				const options = ctx.selectors.map(s => `${s}::part(options)`);
				const option = ctx.selectors.map(s => `${s}::part(option)`);
				const optionHover = ctx.selectors.map(s => `${s}::part(option-enabled):hover`);
				const selected = ctx.selectors.map(s => `${s}::part(option-selected)`);
				const selectedHover = ctx.selectors.map(s => `${s}::part(option-selected):hover`);
				return authorPaint([
					ctx.style(options, 'background: transparent; border: none; padding: 0.35rem 0.2rem; gap: 0.55rem; overflow: visible;'),
					ctx.style(option, [
						'background: transparent;',
						'border: none;',
						'border-bottom: 2px solid var(--en-color-line);',
						'border-radius: 0;',
						'color: var(--en-color-text);',
						'font-family: var(--en-font-heading-small-family);',
						'font-weight: 700;',
						'letter-spacing: 0.04em;',
						'text-transform: uppercase;',
						'transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease;',
					].join(' ')),
					`@media (prefers-reduced-motion: no-preference) { ${ctx.style(option, 'transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease, rotate 180ms cubic-bezier(0.2, 0.8, 0.2, 1), scale 180ms cubic-bezier(0.2, 0.8, 0.2, 1);')} }`,
					`@media (hover: hover) { ${ctx.style(optionHover, 'background: var(--en-color-surface-subtle); color: var(--en-color-text); border-bottom-color: var(--en-color-action); rotate: -1deg;')} }`,
					ctx.style(selected, [
						'background: var(--en-color-action);',
						'color: var(--en-color-on-action);',
						'border-bottom-color: var(--en-color-action);',
						'rotate: -3deg;',
						'scale: 1.06;',
						'z-index: 1;',
						'box-shadow: 4px 4px 0 var(--en-color-text);',
					].join(' ')),
					`@media (hover: hover) { ${ctx.style(selectedHover, 'background: var(--en-color-action-hover); color: var(--en-color-on-action); border-bottom-color: var(--en-color-action-hover); rotate: -3deg; scale: 1.06;')} }`,
				].join('\n'));
			},
		},
	},
	'sleeve-tabs': {
		'tilted-stamp': {
			roles: {},
			render(ctx) {
				const lists = ctx.selectors.filter(s => /\ben-tabs\b/.test(s)).map(s => `${s}::part(tab-list)`);
				const tabs = ctx.selectors.filter(s => /\ben-tab\b/.test(s));
				const controls = tabs.map(s => `${s}::part(base)`);
				const selected = tabs.flatMap(s => [`${s}[aria-selected="true"]::part(base)`, `${s}[selected]::part(base)`]);
				const selectedHovered = tabs.flatMap(s => [`${s}[aria-selected="true"]::part(base):hover`, `${s}[selected]::part(base):hover`]);
				const hovered = tabs.map(s => `${s}:not([disabled]):not([aria-disabled="true"]):not([aria-selected="true"]):not([selected])::part(base):hover`);
				return authorPaint([
					lists.length ? ctx.style(lists, 'background: transparent; border: none; border-bottom: 2px solid var(--en-color-line); gap: 0.55rem; padding-block: 0.35rem; overflow: visible;') : '',
					controls.length ? ctx.style(controls, [
						'border-radius: 0;',
						'border-bottom: 2px solid transparent;',
						'font-family: var(--en-font-heading-small-family);',
						'font-weight: 700;',
						'letter-spacing: 0.04em;',
						'text-transform: uppercase;',
					].join(' ')) : '',
					controls.length ? `@media (prefers-reduced-motion: no-preference) { ${ctx.style(controls, 'transition: background-color 150ms ease, color 150ms ease, rotate 180ms cubic-bezier(0.2, 0.8, 0.2, 1), scale 180ms cubic-bezier(0.2, 0.8, 0.2, 1);')} }` : '',
					hovered.length ? `@media (hover: hover) { ${ctx.style(hovered, 'background: var(--en-color-surface-subtle); color: var(--en-color-text); rotate: -1deg;')} }` : '',
					selected.length ? ctx.style(selected, [
						'background: var(--en-color-action);',
						'color: var(--en-color-on-action);',
						'border-color: var(--en-color-action);',
						'rotate: -2.5deg;',
						'scale: 1.05;',
						'z-index: 1;',
						'box-shadow: 4px 4px 0 var(--en-color-text);',
					].join(' ')) : '',
					selectedHovered.length ? `@media (hover: hover) { ${ctx.style(selectedHovered, 'background: var(--en-color-action-hover); color: var(--en-color-on-action); border-color: var(--en-color-action-hover); rotate: -2.5deg; scale: 1.05;')} }` : '',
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
				const primary = buttons.map(s => `${s}:not([variant="secondary"]):not([variant="ghost"]):not([variant="danger"])::part(control)`);
				const primaryHover = buttons.map(s => `${s}:not([variant="secondary"]):not([variant="ghost"]):not([variant="danger"]):not([disabled])::part(control):hover`);
				const primaryActive = buttons.map(s => `${s}:not([variant="secondary"]):not([variant="ghost"]):not([variant="danger"]):not([disabled])::part(control):active`);
				const secondary = [
					...buttons.map(s => `${s}[variant="secondary"]::part(control)`),
					...toggles.map(s => `${s}:not([pressed="true"]):not([pressed="mixed"])::part(control)`),
				];
				const secondaryHover = [
					...buttons.map(s => `${s}[variant="secondary"]:not([disabled])::part(control):hover`),
					...toggles.map(s => `${s}:not([pressed="true"]):not([pressed="mixed"]):not([disabled])::part(control):hover`),
				];
				const pressedToggle = toggles.flatMap(s => [`${s}[pressed="true"]::part(control)`, `${s}[pressed="mixed"]::part(control)`]);
				const pressedToggleHover = toggles.flatMap(s => [`${s}[pressed="true"]:not([disabled])::part(control):hover`, `${s}[pressed="mixed"]:not([disabled])::part(control):hover`]);
				const joinedPressedToggle = toggles.flatMap(s => [
					`en-button-group[joined] ${s}[pressed="true"]::part(control)`,
					`en-button-group[joined] ${s}[pressed="mixed"]::part(control)`,
				]);
				const joinedPressedToggleHover = toggles.flatMap(s => [
					`en-button-group[joined] ${s}[pressed="true"]:not([disabled])::part(control):hover`,
					`en-button-group[joined] ${s}[pressed="mixed"]:not([disabled])::part(control):hover`,
				]);
				return authorPaint([
					controls.length ? ctx.style(controls, [
						'border-radius: 0;',
						'font-family: var(--en-font-heading-small-family);',
						'font-weight: 700;',
						'letter-spacing: 0.05em;',
						'text-transform: uppercase;',
					].join(' ')) : '',
					primary.length ? ctx.style(primary, 'border: 2px solid var(--en-color-text); box-shadow: 4px 4px 0 var(--en-color-text);') : '',
					primaryHover.length ? `@media (hover: hover) { ${ctx.style(primaryHover, 'translate: -1px -1px; box-shadow: 5px 5px 0 var(--en-color-text);')} }` : '',
					primaryActive.length ? ctx.style(primaryActive, 'translate: 3px 3px; box-shadow: 1px 1px 0 var(--en-color-text);') : '',
					secondary.length ? ctx.style(secondary, 'border: 2px solid var(--en-color-text);') : '',
					secondaryHover.length ? `@media (hover: hover) { ${ctx.style(secondaryHover, 'box-shadow: 4px 4px 0 var(--en-color-action); translate: -1px -1px;')} }` : '',
					pressedToggle.length ? ctx.style(pressedToggle, [
						'background: var(--en-color-action);',
						'color: var(--en-color-on-action);',
						'border: 2px solid var(--en-color-text);',
						'rotate: -2.5deg;',
						'scale: 1.05;',
						'z-index: 1;',
						'box-shadow: 4px 4px 0 var(--en-color-text);',
					].join(' ')) : '',
					pressedToggleHover.length ? `@media (hover: hover) { ${ctx.style(pressedToggleHover, 'background: var(--en-color-action-hover); color: var(--en-color-on-action); rotate: -2.5deg; scale: 1.05;')} }` : '',
					joinedPressedToggle.length ? ctx.style(joinedPressedToggle, 'rotate: 0deg; scale: 1; box-shadow: none;') : '',
					joinedPressedToggleHover.length ? `@media (hover: hover) { ${ctx.style(joinedPressedToggleHover, 'rotate: 0deg; scale: 1; box-shadow: none;')} }` : '',
					toggles.length ? `@media (hover: hover) { ${ctx.style(toggles.map(s => `en-button-group[joined] ${s}:not([pressed="true"]):not([pressed="mixed"]):not([disabled])::part(control):hover`), 'translate: 0 0; box-shadow: none; border-color: var(--en-color-action);')} }` : '',
					controls.length ? `@media (prefers-reduced-motion: no-preference) { ${ctx.style(controls, 'transition: background-color 150ms ease, color 150ms ease, rotate 180ms cubic-bezier(0.2, 0.8, 0.2, 1), scale 180ms cubic-bezier(0.2, 0.8, 0.2, 1), translate 100ms ease, box-shadow 100ms ease;')} }` : '',
				].filter(Boolean).join('\n'));
			},
		},
	},
	'sleeve-surface': {
		'swiss-frame': {
			roles: {},
			render(ctx) {
				const cards = ctx.selectors.filter(s => /\ben-card\b|\.en-card\b/.test(s));
				const cardParts = cards.map(s => /:where\(\.en-/.test(s) ? s : `${s}::part(base)`);
				const overlays = ctx.selectors
					.filter(s => /\ben-(?:dialog|drawer|popover|hover-card|menu|tooltip)\b|\.en-(?:menu|tooltip|listbox)\b/.test(s))
					.map(s => /:where\(\.en-/.test(s) ? s : `${s}::part(surface)`);
				const alerts = ctx.selectors.filter(s => /\ben-(?:alert|toast)\b/.test(s)).map(s => `${s}::part(base)`);
				return authorPaint([
					cardParts.length ? ctx.style(cardParts, [
						'border-radius: 0;',
						'border: 2px solid var(--en-color-text);',
						'border-block-start: 8px solid var(--en-color-action);',
						'box-shadow: 6px 6px 0 var(--en-color-text);',
					].join(' ')) : '',
					overlays.length ? ctx.style(overlays, [
						'border-radius: 0;',
						'border: 3px solid var(--en-color-text);',
						'box-shadow: 6px 6px 0 var(--en-color-action), 10px 10px 0 var(--en-color-text);',
					].join(' ')) : '',
					alerts.length ? ctx.style(alerts, [
						'border-radius: 0;',
						'border: 2px solid var(--en-color-text);',
						'border-inline-start: 8px solid var(--en-color-action);',
						'box-shadow: 4px 4px 0 var(--en-color-text);',
					].join(' ')) : '',
				].filter(Boolean).join('\n'));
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
				const choices = ctx.selectors.filter(s => /\ben-(?:checkbox|radio)\b/.test(s));
				const switches = ctx.selectors.filter(s => /\ben-switch\b/.test(s));
				const fields = ctx.selectors.filter(s => /\ben-(?:text-field|select|combobox|textarea|search-input|number-field)\b/.test(s));
				return authorPaint([
					badges.length ? ctx.style(
						badges.map(s => `${s}::part(base)`),
						'border-radius: 0; font-family: var(--en-font-heading-small-family); font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; border: 2px solid var(--en-color-text); box-shadow: 3px 3px 0 var(--en-color-text);',
					) : '',
					badges.length ? ctx.style(
						badges.map(s => `${s}[variant="accent"]::part(base)`),
						'background: var(--en-color-action); color: var(--en-color-on-action); rotate: -2.5deg;',
					) : '',
					pagination.length ? ctx.style(
						pagination.map(s => `${s}::part(page-current)`),
						'background: var(--en-color-action); color: var(--en-color-on-action); border: 2px solid var(--en-color-text); rotate: -3deg; scale: 1.06; z-index: 1; box-shadow: 4px 4px 0 var(--en-color-text);',
					) : '',
					accordion.length ? ctx.style(
						accordion.map(s => `${s}::part(summary)`),
						'font-family: var(--en-font-heading-small-family); font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; border-radius: 0;',
					) : '',
					choices.length ? ctx.style(
						choices.map(s => `${s}::part(control):checked`),
						'box-shadow: 3px 3px 0 var(--en-color-text);',
					) : '',
					switches.length ? ctx.style(
						switches.map(s => `${s}::part(control)`),
						'border-radius: 999px; border: 2px solid var(--en-color-text); box-shadow: 3px 3px 0 var(--en-color-text);',
					) : '',
					fields.length ? ctx.style(
						fields.map(s => `${s}::part(control)`),
						'border-radius: 0; border: 2px solid var(--en-color-text);',
					) : '',
					fields.length ? ctx.style(
						fields.map(s => `${s}:focus-within::part(control)`),
						'box-shadow: 4px 4px 0 var(--en-color-action);',
					) : '',
				].filter(Boolean).join('\n'));
			},
		},
	},
} as const satisfies CompanionPresentationRegistry;
