import { authorPaint, type CompanionPresentationRegistry } from './presentation.js';

export const observatoryTargets = {
	'observatory-surface': ['en-card', 'en-dialog', 'en-popover', '.en-card', '.en-dialog', '.en-popover'],
	'observatory-control': ['en-button', 'en-toggle-button', 'en-segmented-control', 'en-badge', 'en-tag'],
} as const;

export const observatoryPresentations = {
	'observatory-surface': {
		'refractive-glass': {
			roles: {},
			render(ctx) {
				const hosts = ctx.selectors.filter(s => !/:where\(\.en-/.test(s));
				const natives = ctx.selectors.filter(s => /:where\(\.en-/.test(s));
				const surfaceParts = hosts.flatMap(s =>
					/\ben-card\b/.test(s) ? [`${s}::part(base)`] : [`${s}::part(surface)`],
				);
				const allSurfaces = [...surfaceParts, ...natives];
				return authorPaint(
					ctx.style(allSurfaces, [
						'background: color-mix(in oklab, var(--en-color-surface) 84%, transparent);',
						'border-color: color-mix(in oklab, var(--en-color-text) 16%, transparent);',
						'box-shadow: inset 0 1px 0 color-mix(in oklab, var(--en-color-text) 14%, transparent), var(--en-shadow-card);',
					].join(' '))
					+ `\n@supports (backdrop-filter: blur(1px)) { ${ctx.style(allSurfaces, 'backdrop-filter: blur(12px) saturate(1.25); -webkit-backdrop-filter: blur(12px) saturate(1.25);')} }`,
				);
			},
		},
	},
	'observatory-control': {
		'tactile-telemetry': {
			roles: {},
			render(ctx) {
				const buttons = ctx.selectors.filter(s => /\ben-(?:toggle-)?button\b/.test(s));
				const segmented = ctx.selectors.filter(s => /\ben-segmented-control\b/.test(s));
				const meta = ctx.selectors.filter(s => /\ben-(?:badge|tag)\b/.test(s));
				return authorPaint([
					buttons.length ? ctx.style(
						buttons.map(s => `${s}::part(control)`),
						'box-shadow: inset 0 1px 0 color-mix(in oklab, white 22%, transparent), var(--en-button-shadow, none);',
					) : '',
					segmented.length ? [
						ctx.style(
							segmented.map(s => `${s}::part(options)`),
							'background: color-mix(in oklab, var(--en-color-surface-subtle) 82%, transparent); border-color: color-mix(in oklab, var(--en-color-text) 16%, transparent); border-radius: 999px; padding: 0.2rem;',
						),
						ctx.style(
							segmented.map(s => `${s}::part(option)`),
							'border-radius: 999px; border-color: transparent;',
						),
						ctx.style(
							segmented.map(s => `${s}::part(option-selected)`),
							'background: var(--en-color-action); color: var(--en-color-on-action); box-shadow: inset 0 1px 0 color-mix(in oklab, white 24%, transparent);',
						),
					].join('\n') : '',
					meta.length ? ctx.style(
						meta.map(s => `${s}::part(base)`),
						'font-family: var(--en-font-metadata-family); letter-spacing: 0.06em; text-transform: uppercase; border-color: color-mix(in oklab, var(--en-color-text) 18%, transparent);',
					) : '',
				].filter(Boolean).join('\n'));
			},
		},
	},
} as const satisfies CompanionPresentationRegistry;
